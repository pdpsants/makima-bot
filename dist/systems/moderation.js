"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addWarning = addWarning;
exports.getWarnings = getWarnings;
exports.clearWarnings = clearWarnings;
exports.removeWarning = removeWarning;
exports.parseDuration = parseDuration;
exports.logModerationAction = logModerationAction;
const config_1 = require("./config");
const logs_1 = require("./logs");
function addWarning(guildId, userId, moderatorId, reason) {
    const warning = { id: (0, config_1.createId)("warn"), userId, moderatorId, reason, createdAt: Date.now() };
    (0, config_1.updateGuildConfig)(guildId, (draft) => {
        draft.moderation.warnings[userId] ??= [];
        draft.moderation.warnings[userId].push(warning);
    });
    return warning;
}
function getWarnings(guildId, userId) {
    return (0, config_1.getGuildConfig)(guildId).moderation.warnings[userId] ?? [];
}
function clearWarnings(guildId, userId) {
    (0, config_1.updateGuildConfig)(guildId, (draft) => {
        delete draft.moderation.warnings[userId];
    });
}
function removeWarning(guildId, userId, warningId) {
    let removed = false;
    (0, config_1.updateGuildConfig)(guildId, (draft) => {
        const warnings = draft.moderation.warnings[userId] ?? [];
        const next = warnings.filter((warning) => warning.id !== warningId);
        removed = next.length !== warnings.length;
        if (next.length)
            draft.moderation.warnings[userId] = next;
        else
            delete draft.moderation.warnings[userId];
    });
    return removed;
}
function parseDuration(input) {
    const match = input?.toLowerCase().match(/^(\d+)(s|m|h|d)$/);
    if (!match)
        return null;
    const value = Number(match[1]);
    const unit = match[2];
    const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
    return value * multipliers[unit];
}
async function logModerationAction(guild, title, moderator, target, reason) {
    const targetUser = "user" in target ? target.user : target;
    await (0, logs_1.sendGuildLog)(guild, {
        title,
        description: `Alvo: ${targetUser.tag} (${targetUser.id})\nModerador: ${moderator.tag}\nMotivo: ${reason}`,
        color: 0xff4d4d
    });
}
