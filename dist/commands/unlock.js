"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const logs_1 = require("../systems/logs");
exports.command = {
    name: "unlock",
    aliases: ["destrancar"],
    description: "Remove o bloqueio de envio do canal.",
    usage: "mk!unlock [#canal]",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageChannels],
    async execute(message) {
        if (!message.guild)
            return;
        const channel = message.mentions.channels.first() ?? message.channel;
        if (!("permissionOverwrites" in channel)) {
            await message.reply("Esse canal nao pode ser destrancado.");
            return;
        }
        await channel.permissionOverwrites.edit(message.guild.roles.everyone, { SendMessages: null }, { reason: `Destrancado por ${message.author.tag}` });
        await message.reply(`${channel} foi destrancado.`);
        await (0, logs_1.sendGuildLog)(message.guild, { title: "Canal destrancado", description: `${message.author.tag} destrancou ${channel}.`, color: 0x57f287 });
    }
};
