"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
exports.command = {
    name: "avatar",
    aliases: ["av", "foto"],
    description: "Mostra o avatar de um usuario em alta qualidade.",
    usage: "mk!avatar [@usuario]",
    async execute(message) {
        const user = message.mentions.users.first() ?? message.author;
        const avatar = user.displayAvatarURL({ size: 1024 });
        const embed = new discord_js_1.EmbedBuilder()
            .setColor("#7b2cff")
            .setTitle(`Avatar de ${user.username}`)
            .setImage(avatar)
            .setDescription(`[Abrir imagem](${avatar})`);
        await message.reply({ embeds: [embed] });
    }
};
