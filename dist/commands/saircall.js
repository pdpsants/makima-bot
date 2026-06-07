"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const voice_1 = require("@discordjs/voice");
const logs_1 = require("../systems/logs");
exports.command = {
    name: "saircall",
    aliases: ["leave", "disconnect", "desconectar", "sairvoz"],
    description: "Desconecta o bot da call atual.",
    usage: "mk!saircall",
    guildOnly: true,
    async execute(message) {
        if (!message.guild)
            return;
        const connection = (0, voice_1.getVoiceConnection)(message.guild.id);
        if (!connection) {
            await message.reply("Nao estou conectado em nenhuma call desse servidor.");
            return;
        }
        connection.destroy();
        const embed = new discord_js_1.EmbedBuilder()
            .setColor("#7b2cff")
            .setTitle("Desconectado da call")
            .setDescription("Sai da call com sucesso.");
        await message.reply({ embeds: [embed] });
        await (0, logs_1.sendGuildLog)(message.guild, { title: "Bot desconectado da call", description: `${message.author.tag} desconectou o bot da call.`, color: 0x7b2cff });
    }
};
