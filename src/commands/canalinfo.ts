import { EmbedBuilder } from "discord.js";
import { Command } from "../structs/types/commands";

function timeTag(timestamp: number | null) {
  return timestamp ? `<t:${Math.floor(timestamp / 1000)}:F>` : "Desconhecido";
}

export const command: Command = {
  name: "canalinfo",
  aliases: ["channelinfo", "ci"],
  description: "Mostra detalhes do canal atual ou mencionado.",
  usage: "mk!canalinfo [#canal]",
  guildOnly: true,
  async execute(message) {
    if (!message.guild) return;
    const channel = message.mentions.channels.first() ?? message.channel;
    const parentName = "parent" in channel && channel.parent ? channel.parent.name : "Nenhuma";
    const name = "name" in channel ? channel.name : "Canal";
    const embed = new EmbedBuilder()
      .setColor("#7b2cff")
      .setTitle(`Canal: ${name}`)
      .addFields(
        { name: "ID", value: channel.id, inline: true },
        { name: "Tipo", value: `${channel.type}`, inline: true },
        { name: "Categoria", value: parentName, inline: true },
        { name: "Criado em", value: timeTag(channel.createdTimestamp), inline: false }
      );
    await message.reply({ embeds: [embed] });
  }
};
