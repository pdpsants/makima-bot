"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const logs_1 = require("../systems/logs");
function parseSeconds(value) {
    const amount = Number(value);
    if (!Number.isFinite(amount) || amount < 0)
        return null;
    return Math.min(Math.floor(amount), 21600);
}
exports.command = {
    name: "slowmode",
    aliases: ["slow", "modo-lento"],
    description: "Configura o modo lento de um canal.",
    usage: "mk!slowmode [#canal] <segundos>",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageChannels],
    async execute(message, args) {
        if (!message.guild)
            return;
        const mentioned = message.mentions.channels.first();
        const channel = mentioned ?? message.channel;
        if (!("setRateLimitPerUser" in channel)) {
            await message.reply("Esse canal nao aceita modo lento.");
            return;
        }
        const seconds = parseSeconds(mentioned ? args[1] : args[0]);
        if (seconds === null) {
            await message.reply("Use `mk!slowmode 5` ou `mk!slowmode #canal 5`. Use `0` para desligar.");
            return;
        }
        await channel.setRateLimitPerUser(seconds, `Slowmode alterado por ${message.author.tag}`);
        await message.reply(seconds === 0 ? `Modo lento desligado em ${channel}.` : `Modo lento de ${seconds}s aplicado em ${channel}.`);
        await (0, logs_1.sendGuildLog)(message.guild, { title: "Slowmode alterado", description: `${message.author.tag} definiu ${seconds}s em ${channel}.`, color: 0x7b2cff });
    }
};
