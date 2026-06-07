import { GuildMember, Message, PermissionFlagsBits } from "discord.js";
import { getGuildConfig } from "./config";
import { sendGuildLog } from "./logs";

const floodBuckets = new Map<string, number[]>();
const raidBuckets = new Map<string, number[]>();

export async function handleAntiFlood(message: Message) {
  if (!message.guild || !message.member || message.author.bot) return false;
  const config = getGuildConfig(message.guild.id).security.antiFlood;
  if (!config.enabled || message.member.permissions.has(PermissionFlagsBits.ManageMessages)) return false;

  const now = Date.now();
  const key = `${message.guild.id}:${message.author.id}`;
  const recent = (floodBuckets.get(key) ?? []).filter((item) => now - item <= config.windowMs);
  recent.push(now);
  floodBuckets.set(key, recent);

  if (recent.length <= config.maxMessages) return false;
  floodBuckets.set(key, []);

  if (message.member.moderatable) await message.member.timeout(config.timeoutMs, "Anti-flood automatico").catch(() => undefined);
  await message.delete().catch(() => undefined);
  await sendGuildLog(message.guild, {
    title: "Anti-flood acionado",
    description: `${message.author.tag} enviou ${recent.length} mensagens em ${Math.round(config.windowMs / 1000)}s.`,
    color: 0xff4d4d
  });
  return true;
}

export async function handleAntiRaid(member: GuildMember) {
  const config = getGuildConfig(member.guild.id).security.antiRaid;
  if (!config.enabled) return;

  const now = Date.now();
  const recent = (raidBuckets.get(member.guild.id) ?? []).filter((item) => now - item <= config.windowMs);
  recent.push(now);
  raidBuckets.set(member.guild.id, recent);

  if (recent.length < config.joinLimit) return;

  await sendGuildLog(member.guild, {
    title: "Anti-raid acionado",
    description: `${recent.length} entradas detectadas em ${Math.round(config.windowMs / 1000)}s. Ultima entrada: ${member.user.tag}.`,
    color: 0xff0000
  });

  if (config.action === "kick" && member.kickable) await member.kick("Anti-raid automatico").catch(() => undefined);
}
