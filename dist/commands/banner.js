"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
exports.command = {
    name: "banner",
    aliases: ["capa"],
    description: "Mostra o banner de um usuario, quando ele tiver um.",
    usage: "mk!banner [@usuario]",
    async execute(message, _args, client) {
        const baseUser = message.mentions.users.first() ?? message.author;
        const user = await client.users.fetch(baseUser.id, { force: true }).catch(() => baseUser);
        const banner = user.bannerURL({ size: 1024 });
        if (!banner) {
            await message.reply("Esse usuario nao possui banner publico.");
            return;
        }
        const embed = new discord_js_1.EmbedBuilder()
            .setColor("#7b2cff")
            .setTitle(`Banner de ${user.username}`)
            .setImage(banner)
            .setDescription(`[Abrir imagem](${banner})`);
        await message.reply({ embeds: [embed] });
    }
};
