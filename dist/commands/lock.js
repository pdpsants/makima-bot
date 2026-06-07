"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const logs_1 = require("../systems/logs");
exports.command = {
    name: "lock",
    aliases: ["trancar"],
    description: "Tranca o canal para membros comuns.",
    usage: "mk!lock [#canal] [motivo]",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageChannels],
    async execute(message, args) {
        if (!message.guild)
            return;
        const channel = message.mentions.channels.first() ?? message.channel;
        if (!("permissionOverwrites" in channel)) {
            await message.reply("Esse canal nao pode ser trancado.");
            return;
        }
        const reasonStart = message.mentions.channels.first() ? 1 : 0;
        const reason = args.slice(reasonStart).join(" ") || `Trancado por ${message.author.tag}`;
        await channel.permissionOverwrites.edit(message.guild.roles.everyone, { SendMessages: false }, { reason });
        await message.reply(`${channel} foi trancado.`);
        await (0, logs_1.sendGuildLog)(message.guild, { title: "Canal trancado", description: `${message.author.tag} trancou ${channel}.\nMotivo: ${reason}`, color: 0xff9900 });
    }
};
