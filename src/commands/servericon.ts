import { EmbedBuilder } from "discord.js";
import { Command } from "../structs/types/commands";

export const command: Command = {
  name: "servericon",
  aliases: ["icon", "icone"],
  description: "Mostra o icone do servidor.",
  usage: "mk!servericon",
  guildOnly: true,
  async execute(message) {
    if (!message.guild) return;
    const icon = message.guild.iconURL({ size: 1024 });
    if (!icon) {
      await message.reply("Esse servidor nao tem icone.");
      return;
    }
    await message.reply({ embeds: [new EmbedBuilder().setColor("#7b2cff").setTitle(`Icone de ${message.guild.name}`).setImage(icon).setDescription(`[Abrir imagem](${icon})`)] });
  }
};
