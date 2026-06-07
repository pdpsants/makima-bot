"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendWelcome = sendWelcome;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
function render(template, member) {
    return template
        .replaceAll("{user}", `${member}`)
        .replaceAll("{username}", member.user.username)
        .replaceAll("{server}", member.guild.name)
        .replaceAll("{members}", `${member.guild.memberCount}`);
}
async function sendWelcome(member) {
    const config = (0, config_1.getGuildConfig)(member.guild.id);
    if (config.welcome.autoRoleId)
        await member.roles.add(config.welcome.autoRoleId).catch(() => undefined);
    if (!config.welcome.enabled || !config.welcome.channelId)
        return;
    const channel = await member.guild.channels.fetch(config.welcome.channelId).catch(() => null);
    if (!channel || !channel.isTextBased())
        return;
    await channel.send({
        content: `${member}`,
        embeds: [new discord_js_1.EmbedBuilder().setColor(0x2cff8f).setTitle("Bem-vindo(a)").setDescription(render(config.welcome.message, member)).setThumbnail(member.user.displayAvatarURL()).setTimestamp()]
    }).catch(() => undefined);
}
