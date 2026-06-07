import { Guild, GuildMember, User } from "discord.js";
import { createId, getGuildConfig, updateGuildConfig, WarningRecord } from "./config";
import { sendGuildLog } from "./logs";

export function addWarning(guildId: string, userId: string, moderatorId: string, reason: string) {
  const warning: WarningRecord = { id: createId("warn"), userId, moderatorId, reason, createdAt: Date.now() };
  updateGuildConfig(guildId, (draft) => {
    draft.moderation.warnings[userId] ??= [];
    draft.moderation.warnings[userId].push(warning);
  });
  return warning;
}

export function getWarnings(guildId: string, userId: string) {
  return getGuildConfig(guildId).moderation.warnings[userId] ?? [];
}

export function clearWarnings(guildId: string, userId: string) {
  updateGuildConfig(guildId, (draft) => {
    delete draft.moderation.warnings[userId];
  });
}

export function removeWarning(guildId: string, userId: string, warningId: string) {
  let removed = false;
  updateGuildConfig(guildId, (draft) => {
    const warnings = draft.moderation.warnings[userId] ?? [];
    const next = warnings.filter((warning) => warning.id !== warningId);
    removed = next.length !== warnings.length;
    if (next.length) draft.moderation.warnings[userId] = next;
    else delete draft.moderation.warnings[userId];
  });
  return removed;
}

export function parseDuration(input: string | undefined) {
  const match = input?.toLowerCase().match(/^(\d+)(s|m|h|d)$/);
  if (!match) return null;
  const value = Number(match[1]);
  const unit = match[2];
  const multipliers: Record<string, number> = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
  return value * multipliers[unit];
}

export async function logModerationAction(guild: Guild, title: string, moderator: User, target: User | GuildMember, reason: string) {
  const targetUser = "user" in target ? target.user : target;
  await sendGuildLog(guild, {
    title,
    description: `Alvo: ${targetUser.tag} (${targetUser.id})\nModerador: ${moderator.tag}\nMotivo: ${reason}`,
    color: 0xff4d4d
  });
}
