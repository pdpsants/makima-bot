import { PermissionFlagsBits } from "discord.js";
import { BotEvent } from "../structs/types/events";
import { getGuildConfig, updateGuildConfig } from "../systems/config";
import { handleAutoMod } from "../systems/automod";
import { handleAntiFlood } from "../systems/security";

type MessageCreate = Parameters<BotEvent<"messageCreate">["execute"]>[1];

function deleteCommandMessage(message: MessageCreate) {
  if (!message.guild) return;
  if (!getGuildConfig(message.guild.id).commands.deleteAfterUse || !message.deletable) return;
  setTimeout(() => message.delete().catch(() => undefined), 2500);
}

function formatAfkTime(since: number) {
  const seconds = Math.max(1, Math.floor((Date.now() - since) / 1000));
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

async function handleAfk(message: MessageCreate) {
  if (!message.guild) return;
  const config = getGuildConfig(message.guild.id);
  const ownAfk = config.afk.users[message.author.id];

  if (ownAfk) {
    updateGuildConfig(message.guild.id, (draft) => {
      delete draft.afk.users[message.author.id];
    });
    const reply = await message.reply(`AFK removido. Voce ficou ausente por ${formatAfkTime(ownAfk.since)}.`).catch(() => undefined);
    if (reply) setTimeout(() => reply.delete().catch(() => undefined), 6000);
  }

  const mentionedAfk = [...message.mentions.users.values()]
    .filter((user) => !user.bot && config.afk.users[user.id])
    .slice(0, 3);

  if (!mentionedAfk.length) return;

  const lines = mentionedAfk.map((user) => {
    const afk = config.afk.users[user.id];
    return `${user.username} esta AFK ha ${formatAfkTime(afk.since)}: ${afk.reason}`;
  });
  const reply = await message.reply({ content: lines.join("\n"), allowedMentions: { repliedUser: false, users: [] } }).catch(() => undefined);
  if (reply) setTimeout(() => reply.delete().catch(() => undefined), 10000);
}

export const event: BotEvent<"messageCreate"> = {
  name: "messageCreate",
  async execute(client, message) {
    if (message.author.bot) return;
    await handleAfk(message);
    if (await handleAutoMod(message)) return;
    if (await handleAntiFlood(message)) return;

    const prefix = message.guild ? getGuildConfig(message.guild.id).prefix : process.env.PREFIX || "mk!";
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/\s+/);
    const commandName = args.shift()?.toLowerCase();
    if (!commandName) return;
    const command = client.commands.get(commandName);
    if (!command) return;

    if (command.guildOnly && !message.guild) {
      await message.reply("Esse comando so funciona em servidor.");
      return;
    }

    if (command.permissions?.length) {
      if (!message.member) return;
      const allowed = message.member.permissions.has(PermissionFlagsBits.Administrator) || command.permissions.every((permission) => message.member?.permissions.has(permission));
      if (!allowed) { await message.reply("Voce nao tem permissao para usar esse comando."); return; }
    }

    try {
      await command.execute(message, args, client);
      deleteCommandMessage(message);
    } catch (error) {
      console.error(`[ERRO] Comando ${command.name}:`, error);
      await message.reply("Algo deu errado executando esse comando.").catch(() => undefined);
    }
  }
};
