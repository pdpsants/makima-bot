"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
exports.command = {
    name: "anuncio",
    aliases: ["announce", "avisar"],
    description: "Cria anuncio em embed.",
    usage: "mk!anuncio #canal | Titulo | Mensagem | #7b2cff",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageMessages],
    async execute(message, args) {
        const channel = message.mentions.channels.first() ?? message.channel;
        if (channel.type !== discord_js_1.ChannelType.GuildText)
            return;
        const raw = args.join(" ").replace(`<#${channel.id}>`, "").trim();
        const [title, description] = raw.split("|").map((item) => item.trim());
        if (!title || !description) {
            await message.reply("Use `mk!anuncio #canal | Titulo | Mensagem`.");
            return;
        }
        await channel.send({ embeds: [{ color: 0x7b2cff, title, description, timestamp: new Date().toISOString() }] });
        await message.reply(`Anuncio enviado em ${channel}.`);
    }
};
