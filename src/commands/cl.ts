import { Collection, Message, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { sendGuildLog } from "../systems/logs";

type MessageFetchChannel = {
  messages: { fetch(options: { limit: number }): Promise<Collection<string, Message>> };
  send(content: string): Promise<Message>;
};

type BulkDeleteChannel = MessageFetchChannel & {
  bulkDelete(messages: Collection<string, Message> | Message[], filterOld?: boolean): Promise<Collection<string, Message>>;
};

function parseAmount(value?: string, max = 100) {
  const amount = Number(value);
  if (!value || !Number.isFinite(amount) || amount < 1) return null;
  return Math.min(Math.floor(amount), max);
}

function canSendAndFetch(channel: Message["channel"]): channel is Message["channel"] & MessageFetchChannel {
  return "messages" in channel && "send" in channel;
}

function canBulkDelete(channel: Message["channel"]): channel is Message["channel"] & BulkDeleteChannel {
  return canSendAndFetch(channel) && "bulkDelete" in channel;
}

export const command: Command = {
  name: "cl",
  aliases: ["clear", "limpar", "purge"],
  description: "Limpa mensagens do canal ou as mensagens do bot na DM.",
  usage: "mk!cl <quantidade> | mk!cl @membro <quantidade> | DM: mk!cl <quantidade>",
  async execute(message, args) {
    if (!message.guild) {
      const amount = parseAmount(args[0], 100);
      if (!amount) {
        await message.reply("Use `mk!cl 20` na minha DM. Eu so consigo apagar mensagens que eu enviei.");
        return;
      }
      if (!canSendAndFetch(message.channel)) {
        await message.reply("Nao consigo limpar mensagens nessa conversa.");
        return;
      }

      const botId = message.client.user?.id;
      const fetched = await message.channel.messages.fetch({ limit: Math.min(amount + 10, 100) });
      const botMessages = fetched.filter((item) => item.author.id === botId).first(amount);
      let deleted = 0;

      for (const item of botMessages) {
        const removed = await item.delete().then(() => true).catch(() => false);
        if (removed) deleted += 1;
      }

      const confirmation = await message.channel.send(`${deleted} mensagens minhas foram apagadas nessa DM.`);
      setTimeout(() => confirmation.delete().catch(() => undefined), 5000);
      return;
    }

    if (!message.member?.permissions.has(PermissionFlagsBits.ManageMessages) && !message.member?.permissions.has(PermissionFlagsBits.Administrator)) {
      await message.reply("Voce precisa da permissao Gerenciar Mensagens para limpar chat em servidor.");
      return;
    }
    if (!canBulkDelete(message.channel)) return;

    const target = message.mentions.users.first();
    const amountArg = target ? args[1] : args[0];
    const amount = parseAmount(amountArg, 100);
    if (!amount) {
      await message.reply("Use: `mk!cl 20` ou `mk!cl @membro 20`.");
      return;
    }

    const fetched = await message.channel.messages.fetch({ limit: amount + 1 });
    const messages = target
      ? new Collection<string, Message>(fetched.filter((item) => item.author.id === target.id).first(amount).map((item) => [item.id, item]))
      : fetched.first(amount);
    const deleted = await message.channel.bulkDelete(messages, true);
    const confirmation = await message.channel.send(target ? `${deleted.size} mensagens de ${target} foram apagadas.` : `${deleted.size} mensagens foram apagadas.`);
    setTimeout(() => confirmation.delete().catch(() => undefined), 5000);
    await sendGuildLog(message.guild, { title: "Chat limpo", description: `${message.author.tag} apagou ${deleted.size} mensagens em ${message.channel}.`, color: 0xffcc00 });
  }
};
