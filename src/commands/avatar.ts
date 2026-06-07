import { EmbedBuilder } from "discord.js";
import { Command } from "../structs/types/commands";

export const command: Command = {
  name: "avatar",
  aliases: ["av", "foto"],
  description: "Mostra o avatar de um usuario em alta qualidade.",
  usage: "mk!avatar [@usuario]",
  async execute(message) {
    const user = message.mentions.users.first() ?? message.author;
    const avatar = user.displayAvatarURL({ size: 1024 });
    const embed = new EmbedBuilder()
      .setColor("#7b2cff")
      .setTitle(`Avatar de ${user.username}`)
      .setImage(avatar)
      .setDescription(`[Abrir imagem](${avatar})`);
    await message.reply({ embeds: [embed] });
  }
};
