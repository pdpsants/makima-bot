"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const counters_1 = require("../systems/counters");
exports.command = {
    name: "comunidade",
    aliases: ["server", "servidor"],
    description: "Mostra painel da comunidade.",
    usage: "mk!comunidade",
    guildOnly: true,
    async execute(message) {
        if (!message.guild)
            return;
        await message.reply({ embeds: [new discord_js_1.EmbedBuilder().setColor("#7b2cff").setTitle(message.guild.name).setThumbnail(message.guild.iconURL()).addFields({ name: "Membros", value: `${message.guild.memberCount}`, inline: true }, { name: "Em call", value: `${(0, counters_1.countVoiceMembers)(message.guild)}`, inline: true }, { name: "Canais", value: `${message.guild.channels.cache.size}`, inline: true })] });
    }
};
