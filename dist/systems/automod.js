"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleAutoMod = handleAutoMod;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
const logs_1 = require("./logs");
const inviteRegex = /(discord\.gg\/|discord\.com\/invite\/|discordapp\.com\/invite\/)/i;
const linkRegex = /(https?:\/\/|www\.)/i;
function hasCaps(content, percent, minLength) {
    const letters = content.replace(/[^a-zA-Z]/g, "");
    if (letters.length < minLength)
        return false;
    const upper = letters.replace(/[^A-Z]/g, "");
    return (upper.length / letters.length) * 100 >= percent;
}
async function handleAutoMod(message) {
    if (!message.guild || !message.member || message.author.bot)
        return false;
    const config = (0, config_1.getGuildConfig)(message.guild.id).automod;
    if (!config.enabled || message.member.permissions.has(discord_js_1.PermissionFlagsBits.ManageMessages))
        return false;
    const content = message.content.toLowerCase();
    const mentionCount = message.mentions.users.size + message.mentions.roles.size;
    const bannedWord = config.bannedWords.find((word) => word.trim() && content.includes(word.toLowerCase()));
    let reason = "";
    if (config.blockInvites && inviteRegex.test(message.content))
        reason = "convite de Discord";
    else if (config.blockLinks && linkRegex.test(message.content))
        reason = "link bloqueado";
    else if (config.maxMentions > 0 && mentionCount >= config.maxMentions)
        reason = "muitas mencoes";
    else if (bannedWord)
        reason = `palavra proibida: ${bannedWord}`;
    else if (hasCaps(message.content, config.capsPercent, config.minCapsLength))
        reason = "caps excessivo";
    if (!reason)
        return false;
    await message.delete().catch(() => undefined);
    const warning = "send" in message.channel
        ? await message.channel.send(`${message.author}, mensagem removida pelo automod: ${reason}.`).catch(() => null)
        : null;
    if (warning)
        setTimeout(() => warning.delete().catch(() => undefined), 6000);
    await (0, logs_1.sendGuildLog)(message.guild, {
        title: "Automod acionado",
        description: `Usuario: ${message.author.tag}\nCanal: ${message.channel}\nMotivo: ${reason}`,
        color: 0xffcc00
    });
    return true;
}
