"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
exports.command = {
    name: "servericon",
    aliases: ["icon", "icone"],
    description: "Mostra o icone do servidor.",
    usage: "mk!servericon",
    guildOnly: true,
    async execute(message) {
        if (!message.guild)
            return;
        const icon = message.guild.iconURL({ size: 1024 });
        if (!icon) {
            await message.reply("Esse servidor nao tem icone.");
            return;
        }
        await message.reply({ embeds: [new discord_js_1.EmbedBuilder().setColor("#7b2cff").setTitle(`Icone de ${message.guild.name}`).setImage(icon).setDescription(`[Abrir imagem](${icon})`)] });
    }
};
