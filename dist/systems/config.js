"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGuildConfig = getGuildConfig;
exports.updateGuildConfig = updateGuildConfig;
exports.createId = createId;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const dataDir = path_1.default.join(process.cwd(), "src", "data");
const dataFile = path_1.default.join(dataDir, "guilds.json");
function defaultConfig() {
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
    if (!fs_1.default.existsSync(dataDir))
        fs_1.default.mkdirSync(dataDir, { recursive: true });
    if (!fs_1.default.existsSync(dataFile))
        fs_1.default.writeFileSync(dataFile, JSON.stringify({ guilds: {} }, null, 2));
}
function readStore() {
    ensureStore();
    try {
        const parsed = JSON.parse(fs_1.default.readFileSync(dataFile, "utf8"));
        return parsed.guilds ? parsed : { guilds: {} };
    }
    catch {
        return { guilds: {} };
    }
}
function writeStore(store) {
    ensureStore();
    fs_1.default.writeFileSync(dataFile, JSON.stringify(store, null, 2));
}
function normalize(input) {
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
function getGuildConfig(guildId) {
    const store = readStore();
    const config = normalize(store.guilds[guildId]);
    store.guilds[guildId] = config;
    writeStore(store);
    return config;
}
function updateGuildConfig(guildId, updater) {
    const store = readStore();
    const draft = JSON.parse(JSON.stringify(normalize(store.guilds[guildId])));
    const next = updater(draft) ?? draft;
    const config = normalize(next);
    store.guilds[guildId] = config;
    writeStore(store);
    return config;
}
function createId(prefix) {
    return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
