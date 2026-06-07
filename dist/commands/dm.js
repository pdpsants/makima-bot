"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const logs_1 = require("../systems/logs");
exports.command = {
    name: "dm",
    aliases: ["pv", "privado"],
    description: "Envia uma mensagem privada pelo bot para um usuario.",
    usage: "mk!dm @usuario mensagem",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ModerateMembers],
    async execute(message, args) {
        if (!message.guild)
            return;
        const user = message.mentions.users.first();
        const content = args.slice(1).join(" ").trim();
        if (!user || !content) {
            await message.reply("Use `mk!dm @usuario mensagem`.");
            return;
        }
        const sent = await user.send(content.slice(0, 1900)).then(() => true).catch(() => false);
        if (!sent) {
            await message.reply("Nao consegui enviar DM para esse usuario.");
            return;
        }
        await message.reply(`DM enviada para ${user.tag}.`);
        await (0, logs_1.sendGuildLog)(message.guild, { title: "DM enviada", description: `${message.author.tag} enviou DM para ${user.tag}.\nConteudo: ${content.slice(0, 900)}`, color: 0x7b2cff });
    }
};
