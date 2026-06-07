"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countVoiceMembers = countVoiceMembers;
exports.updateCounters = updateCounters;
exports.counterPermissionOverwrites = counterPermissionOverwrites;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
function countVoiceMembers(guild) {
    return guild.channels.cache.reduce((total, channel) => {
        if (channel.type !== discord_js_1.ChannelType.GuildVoice && channel.type !== discord_js_1.ChannelType.GuildStageVoice)
            return total;
        return total + channel.members.size;
    }, 0);
}
async function renameCounter(guild, channelId, name) {
    if (!channelId)
        return;
    const channel = await guild.channels.fetch(channelId).catch(() => null);
    if (!channel || channel.type !== discord_js_1.ChannelType.GuildVoice || channel.name === name)
        return;
    await channel.setName(name).catch(() => undefined);
}
async function updateCounters(guild) {
    const config = (0, config_1.getGuildConfig)(guild.id);
    await renameCounter(guild, config.counters.serverChannelId, `Membros: ${guild.memberCount}`);
    await renameCounter(guild, config.counters.voiceChannelId, `Em call: ${countVoiceMembers(guild)}`);
}
function counterPermissionOverwrites(guild) {
    return [{ id: guild.roles.everyone.id, deny: [discord_js_1.PermissionFlagsBits.Connect] }];
}
