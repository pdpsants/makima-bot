import { EmbedBuilder, PermissionFlagsBits, Message, User } from "discord.js";
import { Command } from "../structs/types/commands";

type SendableChannel = { send(payload: string | { embeds: EmbedBuilder[] }): Promise<Message> };

function parseMinutes(value?: string) {
  const minutes = Number(value);
  if (!Number.isFinite(minutes) || minutes <= 0) return null;
  return Math.min(Math.floor(minutes), 1440);
}

export const command: Command = {
  name: "sorteio",
  aliases: ["giveaway"],
  description: "Cria um sorteio simples por reacao.",
  usage: "mk!sorteio <minutos> <premio>",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageMessages],
  async execute(message, args) {
    const minutes = parseMinutes(args[0]);
    const prize = args.slice(1).join(" ").trim();

    if (!minutes || !prize) {
      await message.reply("Use `mk!sorteio 10 Nitro`.");
      return;
    }
    if (!message.channel.isTextBased() || !("send" in message.channel)) {
      await message.reply("Nao consigo criar sorteio nesse canal.");
      return;
    }

    const channel = message.channel as SendableChannel;
    const endsAt = Math.floor((Date.now() + minutes * 60 * 1000) / 1000);
    const embed = new EmbedBuilder()
      .setColor("#7b2cff")
      .setTitle("Sorteio")
      .setDescription(`Premio: **${prize.slice(0, 500)}**\nReaja com \uD83C\uDF89 para participar.\nTermina <t:${endsAt}:R>.`)
      .setFooter({ text: `Criado por ${message.author.tag}` })
      .setTimestamp();

    const giveaway = await channel.send({ embeds: [embed] });
    await giveaway.react("\uD83C\uDF89");
    await message.reply("Sorteio criado.");

    setTimeout(async () => {
      const fresh = await giveaway.fetch().catch(() => null);
      const reaction = fresh?.reactions.cache.get("\uD83C\uDF89");
      const users = reaction ? await reaction.users.fetch().catch(() => null) : null;
      const candidates = users?.filter((user: User) => !user.bot).map((user: User) => user) ?? [];
      if (!candidates.length) {
        await channel.send(`Sorteio de **${prize.slice(0, 500)}** encerrado sem participantes.`).catch(() => undefined);
        return;
      }
      const winner = candidates[Math.floor(Math.random() * candidates.length)];
      await channel.send(`Sorteio encerrado. Premio **${prize.slice(0, 500)}** para ${winner}.`).catch(() => undefined);
    }, minutes * 60 * 1000);
  }
};
