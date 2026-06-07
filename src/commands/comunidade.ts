import { EmbedBuilder } from "discord.js";
import { Command } from "../structs/types/commands";
import { countVoiceMembers } from "../systems/counters";

export const command: Command = {
  name: "comunidade",
  aliases: ["server", "servidor"],
  description: "Mostra painel da comunidade.",
  usage: "mk!comunidade",
  guildOnly: true,
  async execute(message) {
    if (!message.guild) return;
    await message.reply({ embeds: [new EmbedBuilder().setColor("#7b2cff").setTitle(message.guild.name).setThumbnail(message.guild.iconURL()).addFields(
      { name: "Membros", value: `${message.guild.memberCount}`, inline: true },
      { name: "Em call", value: `${countVoiceMembers(message.guild)}`, inline: true },
      { name: "Canais", value: `${message.guild.channels.cache.size}`, inline: true }
    )] });
  }
};
