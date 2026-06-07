import fs from "fs";
import path from "path";

export type WarningRecord = {
  id: string;
  userId: string;
  moderatorId: string;
  reason: string;
  createdAt: number;
};

export type ShopProduct = {
  id: string;
  name: string;
  price: number;
  description: string;
  active: boolean;
  createdAt: number;
};

export type AfkRecord = {
  reason: string;
  since: number;
};

export type GuildConfig = {
  prefix: string;
  commands: { deleteAfterUse: boolean };
  logs: { enabled: boolean; channelId?: string };
  security: {
    antiFlood: { enabled: boolean; maxMessages: number; windowMs: number; timeoutMs: number };
    antiRaid: { enabled: boolean; joinLimit: number; windowMs: number; action: "alert" | "kick" };
  };
  counters: { serverChannelId?: string; voiceChannelId?: string };
  welcome: { enabled: boolean; channelId?: string; autoRoleId?: string; message: string };
  verification: { enabled: boolean; roleId?: string; channelId?: string };
  automod: {
    enabled: boolean;
    blockInvites: boolean;
    blockLinks: boolean;
    maxMentions: number;
    bannedWords: string[];
    capsPercent: number;
    minCapsLength: number;
  };
  moderation: { warnings: Record<string, WarningRecord[]> };
  tickets: { categoryId?: string; supportRoleId?: string; open: Record<string, string> };
  instagram: { profiles: Record<string, string> };
  shop: { products: ShopProduct[]; orders: Array<{ id: string; productId: string; userId: string; channelId?: string; createdAt: number }> };
  afk: { users: Record<string, AfkRecord> };
};

type Store = { guilds: Record<string, GuildConfig> };

const dataDir = path.join(process.cwd(), "src", "data");
const dataFile = path.join(dataDir, "guilds.json");

function defaultConfig(): GuildConfig {
  return {
    prefix: process.env.PREFIX || "mk!",
    commands: { deleteAfterUse: true },
    logs: { enabled: false },
    security: {
      antiFlood: { enabled: false, maxMessages: 6, windowMs: 7000, timeoutMs: 5 * 60 * 1000 },
      antiRaid: { enabled: false, joinLimit: 6, windowMs: 30 * 1000, action: "alert" }
    },
    counters: {},
    welcome: { enabled: false, message: "Bem-vindo(a) {user} ao {server}. Agora somos {members} membros." },
    verification: { enabled: false },
    automod: { enabled: false, blockInvites: true, blockLinks: false, maxMentions: 6, bannedWords: [], capsPercent: 75, minCapsLength: 18 },
    moderation: { warnings: {} },
    tickets: { open: {} },
    instagram: { profiles: {} },
    shop: { products: [], orders: [] },
    afk: { users: {} }
  };
}

function ensureStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify({ guilds: {} }, null, 2));
}

function readStore(): Store {
  ensureStore();
  try {
    const parsed = JSON.parse(fs.readFileSync(dataFile, "utf8")) as Store;
    return parsed.guilds ? parsed : { guilds: {} };
  } catch {
    return { guilds: {} };
  }
}

function writeStore(store: Store) {
  ensureStore();
  fs.writeFileSync(dataFile, JSON.stringify(store, null, 2));
}

function normalize(input?: Partial<GuildConfig>): GuildConfig {
  const base = defaultConfig();
  return {
    ...base,
    ...input,
    commands: { ...base.commands, ...input?.commands },
    logs: { ...base.logs, ...input?.logs },
    security: {
      antiFlood: { ...base.security.antiFlood, ...input?.security?.antiFlood },
      antiRaid: { ...base.security.antiRaid, ...input?.security?.antiRaid }
    },
    counters: { ...base.counters, ...input?.counters },
    welcome: { ...base.welcome, ...input?.welcome },
    verification: { ...base.verification, ...input?.verification },
    automod: { ...base.automod, ...input?.automod, bannedWords: input?.automod?.bannedWords ?? base.automod.bannedWords },
    moderation: { warnings: { ...base.moderation.warnings, ...input?.moderation?.warnings } },
    tickets: { ...base.tickets, ...input?.tickets, open: { ...base.tickets.open, ...input?.tickets?.open } },
    instagram: { profiles: { ...base.instagram.profiles, ...input?.instagram?.profiles } },
    shop: { products: input?.shop?.products ?? [], orders: input?.shop?.orders ?? [] },
    afk: { users: { ...base.afk.users, ...input?.afk?.users } }
  };
}

export function getGuildConfig(guildId: string): GuildConfig {
  const store = readStore();
  const config = normalize(store.guilds[guildId]);
  store.guilds[guildId] = config;
  writeStore(store);
  return config;
}

export function updateGuildConfig(guildId: string, updater: (config: GuildConfig) => void | GuildConfig): GuildConfig {
  const store = readStore();
  const draft = JSON.parse(JSON.stringify(normalize(store.guilds[guildId]))) as GuildConfig;
  const next = updater(draft) ?? draft;
  const config = normalize(next);
  store.guilds[guildId] = config;
  writeStore(store);
  return config;
}

export function createId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
