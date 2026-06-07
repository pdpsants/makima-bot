"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.limitText = limitText;
exports.sendGuildLog = sendGuildLog;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
function limitText(text, max = 900) {
    return text.length <= max ? text : `${text.slice(0, max - 3)}...`;
}
async function sendGuildLog(guild, payload) {
    if (!guild)
        return;
    const config = (0, config_1.getGuildConfig)(guild.id);
    if (!config.logs.enabled || !config.logs.channelId)
        return;
    const channel = await guild.channels.fetch(config.logs.channelId).catch(() => null);
    if (!channel || !channel.isTextBased())
        return;
    const embed = new discord_js_1.EmbedBuilder()
        .setColor(payload.color ?? 0x7b2cff)
        .setTitle(payload.title)
        .setDescription(limitText(payload.description, 3800))
        .setTimestamp();
    if (payload.fields?.length)
        embed.addFields(payload.fields.slice(0, 25));
    await channel.send({ embeds: [embed] }).catch(() => undefined);
}
