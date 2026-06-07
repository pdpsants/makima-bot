"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
function timeTag(timestamp) {
    return `<t:${Math.floor(timestamp / 1000)}:F>`;
}
exports.command = {
    name: "serverinfo",
    aliases: ["si", "servidor"],
    description: "Mostra um resumo profissional do servidor.",
    usage: "mk!serverinfo",
    guildOnly: true,
    async execute(message) {
        if (!message.guild)
            return;
        const owner = await message.guild.fetchOwner().catch(() => null);
        const channels = message.guild.channels.cache;
        const embed = new discord_js_1.EmbedBuilder()
            .setColor("#7b2cff")
            .setTitle(message.guild.name)
            .setThumbnail(message.guild.iconURL({ size: 512 }) ?? null)
            .addFields({ name: "ID", value: message.guild.id, inline: true }, { name: "Dono", value: owner ? `${owner.user.tag}` : "Desconhecido", inline: true }, { name: "Membros", value: `${message.guild.memberCount}`, inline: true }, { name: "Cargos", value: `${message.guild.roles.cache.size}`, inline: true }, { name: "Canais", value: `${channels.size}`, inline: true }, { name: "Criado em", value: timeTag(message.guild.createdTimestamp), inline: false });
        await message.reply({ embeds: [embed] });
    }
};
