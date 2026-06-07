import { ChannelType, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";

export const command: Command = {
  name: "anuncio",
  aliases: ["announce", "avisar"],
  description: "Cria anuncio em embed.",
  usage: "mk!anuncio #canal | Titulo | Mensagem | #7b2cff",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageMessages],
  async execute(message, args) {
    const channel = message.mentions.channels.first() ?? message.channel;
    if (channel.type !== ChannelType.GuildText) return;
    const raw = args.join(" ").replace(`<#${channel.id}>`, "").trim();
    const [title, description] = raw.split("|").map((item) => item.trim());
    if (!title || !description) { await message.reply("Use `mk!anuncio #canal | Titulo | Mensagem`."); return; }
    await channel.send({ embeds: [{ color: 0x7b2cff, title, description, timestamp: new Date().toISOString() }] });
    await message.reply(`Anuncio enviado em ${channel}.`);
  }
};
