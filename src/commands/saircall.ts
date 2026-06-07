import { EmbedBuilder } from "discord.js";
import { getVoiceConnection } from "@discordjs/voice";
import { Command } from "../structs/types/commands";
import { sendGuildLog } from "../systems/logs";

export const command: Command = {
  name: "saircall",
  aliases: ["leave", "disconnect", "desconectar", "sairvoz"],
  description: "Desconecta o bot da call atual.",
  usage: "mk!saircall",
  guildOnly: true,
  async execute(message) {
    if (!message.guild) return;
    const connection = getVoiceConnection(message.guild.id);

    if (!connection) {
      await message.reply("Nao estou conectado em nenhuma call desse servidor.");
      return;
    }

    connection.destroy();
    const embed = new EmbedBuilder()
      .setColor("#7b2cff")
      .setTitle("Desconectado da call")
      .setDescription("Sai da call com sucesso.");
    await message.reply({ embeds: [embed] });
    await sendGuildLog(message.guild, { title: "Bot desconectado da call", description: `${message.author.tag} desconectou o bot da call.`, color: 0x7b2cff });
  }
};
