"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const logs_1 = require("../systems/logs");
exports.command = {
    name: "say",
    aliases: ["falar"],
    description: "Faz o bot enviar uma mensagem em um canal.",
    usage: "mk!say [#canal] <mensagem>",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageMessages],
    async execute(message, args) {
        if (!message.guild)
            return;
        const mentioned = message.mentions.channels.first();
        const channel = mentioned ?? message.channel;
        const content = args.slice(mentioned ? 1 : 0).join(" ").trim();
        if (!content) {
            await message.reply("Use `mk!say #canal mensagem` ou `mk!say mensagem`.");
            return;
        }
        if (!channel.isTextBased() || !("send" in channel)) {
            await message.reply("Nao consigo enviar mensagem nesse canal.");
            return;
        }
        await channel.send(content.slice(0, 1900));
        await message.reply(`Mensagem enviada em ${channel}.`);
        await (0, logs_1.sendGuildLog)(message.guild, { title: "Mensagem enviada pelo bot", description: `${message.author.tag} usou say em ${channel}.\nConteudo: ${content.slice(0, 900)}`, color: 0x7b2cff });
    }
};
