import { EmbedBuilder } from "discord.js";
import { Command } from "../structs/types/commands";

function timeTag(timestamp: number) {
  return `<t:${Math.floor(timestamp / 1000)}:F>`;
}

export const command: Command = {
  name: "serverinfo",
  aliases: ["si", "servidor"],
  description: "Mostra um resumo profissional do servidor.",
  usage: "mk!serverinfo",
  guildOnly: true,
  async execute(message) {
    if (!message.guild) return;
    const owner = await message.guild.fetchOwner().catch(() => null);
    const channels = message.guild.channels.cache;
    const embed = new EmbedBuilder()
      .setColor("#7b2cff")
      .setTitle(message.guild.name)
      .setThumbnail(message.guild.iconURL({ size: 512 }) ?? null)
      .addFields(
        { name: "ID", value: message.guild.id, inline: true },
        { name: "Dono", value: owner ? `${owner.user.tag}` : "Desconhecido", inline: true },
        { name: "Membros", value: `${message.guild.memberCount}`, inline: true },
        { name: "Cargos", value: `${message.guild.roles.cache.size}`, inline: true },
        { name: "Canais", value: `${channels.size}`, inline: true },
        { name: "Criado em", value: timeTag(message.guild.createdTimestamp), inline: false }
      );
    await message.reply({ embeds: [embed] });
  }
};
