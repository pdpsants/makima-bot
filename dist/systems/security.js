"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleAntiFlood = handleAntiFlood;
exports.handleAntiRaid = handleAntiRaid;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
const logs_1 = require("./logs");
const floodBuckets = new Map();
const raidBuckets = new Map();
async function handleAntiFlood(message) {
    if (!message.guild || !message.member || message.author.bot)
        return false;
    const config = (0, config_1.getGuildConfig)(message.guild.id).security.antiFlood;
    if (!config.enabled || message.member.permissions.has(discord_js_1.PermissionFlagsBits.ManageMessages))
        return false;
    const now = Date.now();
    const key = `${message.guild.id}:${message.author.id}`;
    const recent = (floodBuckets.get(key) ?? []).filter((item) => now - item <= config.windowMs);
    recent.push(now);
    floodBuckets.set(key, recent);
    if (recent.length <= config.maxMessages)
        return false;
    floodBuckets.set(key, []);
    if (message.member.moderatable)
        await message.member.timeout(config.timeoutMs, "Anti-flood automatico").catch(() => undefined);
    await message.delete().catch(() => undefined);
    await (0, logs_1.sendGuildLog)(message.guild, {
        title: "Anti-flood acionado",
        description: `${message.author.tag} enviou ${recent.length} mensagens em ${Math.round(config.windowMs / 1000)}s.`,
        color: 0xff4d4d
    });
    return true;
}
async function handleAntiRaid(member) {
    const config = (0, config_1.getGuildConfig)(member.guild.id).security.antiRaid;
    if (!config.enabled)
        return;
    const now = Date.now();
    const recent = (raidBuckets.get(member.guild.id) ?? []).filter((item) => now - item <= config.windowMs);
    recent.push(now);
    raidBuckets.set(member.guild.id, recent);
    if (recent.length < config.joinLimit)
        return;
    await (0, logs_1.sendGuildLog)(member.guild, {
        title: "Anti-raid acionado",
        description: `${recent.length} entradas detectadas em ${Math.round(config.windowMs / 1000)}s. Ultima entrada: ${member.user.tag}.`,
        color: 0xff0000
    });
    if (config.action === "kick" && member.kickable)
        await member.kick("Anti-raid automatico").catch(() => undefined);
}
