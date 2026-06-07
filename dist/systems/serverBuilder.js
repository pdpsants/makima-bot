"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateProfessionalRoles = generateProfessionalRoles;
exports.generateProfessionalCategories = generateProfessionalCategories;
exports.generateProfessionalChannels = generateProfessionalChannels;
exports.generateProfessionalServer = generateProfessionalServer;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
const tickets_1 = require("./tickets");
const verification_1 = require("./verification");
const roleTemplates = [
    { key: "owner", name: "👑・Dono", color: 0xffd166, permissions: [discord_js_1.PermissionFlagsBits.Administrator] },
    { key: "admin", name: "⚜️・Administração", color: 0xff4d4d, permissions: [discord_js_1.PermissionFlagsBits.ManageGuild, discord_js_1.PermissionFlagsBits.ManageChannels, discord_js_1.PermissionFlagsBits.ManageRoles, discord_js_1.PermissionFlagsBits.ManageMessages] },
    { key: "mod", name: "🛡️・Moderação", color: 0x7b2cff, permissions: [discord_js_1.PermissionFlagsBits.ManageMessages, discord_js_1.PermissionFlagsBits.ModerateMembers, discord_js_1.PermissionFlagsBits.KickMembers] },
    { key: "support", name: "🎧・Suporte", color: 0x2cff8f, permissions: [discord_js_1.PermissionFlagsBits.ManageMessages] },
    { key: "shop", name: "💼・Equipe Loja", color: 0x2f80ed, permissions: [discord_js_1.PermissionFlagsBits.ManageMessages] },
    { key: "vip", name: "💎・VIP", color: 0xbb6bd9, permissions: [] },
    { key: "customer", name: "🎁・Cliente", color: 0x56ccf2, permissions: [] },
    { key: "verified", name: "✅・Verificado", color: 0x27ae60, permissions: [] },
    { key: "member", name: "👥・Membro", color: 0x95a5a6, permissions: [] },
    { key: "muted", name: "🔇・Silenciado", color: 0x4f4f4f, permissions: [] }
];
const categoryTemplates = [
    { key: "info", name: "📌・INFORMAÇÕES", text: ["📜・regras", "📢・anuncios", "✅・verificacao", "👋・boas-vindas"] },
    { key: "community", name: "💬・COMUNIDADE", text: ["💬・chat-geral", "🤖・comandos", "📸・midia", "🎉・eventos"] },
    { key: "shop", name: "🛒・LOJA", text: ["🛍️・produtos", "💸・pagamentos", "⭐・feedbacks", "📦・entregas"] },
    { key: "support", name: "🎫・SUPORTE", text: ["🎫・abrir-ticket", "🧾・pedidos"] },
    { key: "voice", name: "🔊・CANAIS DE VOZ", voice: ["🔊・Call 1", "🔊・Call 2", "🎵・Música", "💤・AFK"] },
    { key: "staff", name: "🛡️・STAFF", staffOnly: true, text: ["🛡️・staff-chat", "📋・logs", "🧾・punicoes", "⚙️・painel-staff"] }
];
async function getOrCreateRole(guild, template) {
    const existing = guild.roles.cache.find((role) => role.name === template.name);
    if (existing)
        return existing;
    return guild.roles.create({ name: template.name, color: template.color, permissions: template.permissions, hoist: template.key !== "member", reason: "Gerador profissional" });
}
async function generateProfessionalRoles(guild) {
    const roles = {};
    for (const template of roleTemplates)
        roles[template.key] = await getOrCreateRole(guild, template);
    return roles;
}
function staffOverwrites(guild, roles) {
    const staff = [roles.owner, roles.admin, roles.mod, roles.support, roles.shop].filter(Boolean);
    return [
        { id: guild.roles.everyone.id, deny: [discord_js_1.PermissionFlagsBits.ViewChannel] },
        ...staff.map((role) => ({ id: role.id, allow: [discord_js_1.PermissionFlagsBits.ViewChannel, discord_js_1.PermissionFlagsBits.SendMessages, discord_js_1.PermissionFlagsBits.ReadMessageHistory] }))
    ];
}
async function generateProfessionalCategories(guild, roles) {
    const categories = {};
    for (const template of categoryTemplates) {
        const existing = guild.channels.cache.find((channel) => channel.type === discord_js_1.ChannelType.GuildCategory && channel.name === template.name);
        if (existing?.type === discord_js_1.ChannelType.GuildCategory) {
            categories[template.key] = existing;
        }
        else {
            categories[template.key] = await guild.channels.create({
                name: template.name,
                type: discord_js_1.ChannelType.GuildCategory,
                permissionOverwrites: template.staffOnly ? staffOverwrites(guild, roles) : undefined
            });
        }
    }
    return categories;
}
async function generateProfessionalChannels(guild, roles) {
    const categories = await generateProfessionalCategories(guild, roles);
    const textChannels = {};
    const voiceChannels = {};
    for (const template of categoryTemplates) {
        const parent = categories[template.key];
        for (const name of template.text ?? []) {
            const channelName = name.toLowerCase();
            const existing = guild.channels.cache.find((channel) => channel.type === discord_js_1.ChannelType.GuildText && channel.name === channelName && channel.parentId === parent.id);
            const channel = existing ?? await guild.channels.create({ name: channelName, type: discord_js_1.ChannelType.GuildText, parent: parent.id, permissionOverwrites: template.staffOnly ? staffOverwrites(guild, roles) : undefined });
            textChannels[channelName] = channel.id;
        }
        for (const name of template.voice ?? []) {
            const existing = guild.channels.cache.find((channel) => channel.type === discord_js_1.ChannelType.GuildVoice && channel.name === name && channel.parentId === parent.id);
            const channel = existing ?? await guild.channels.create({ name, type: discord_js_1.ChannelType.GuildVoice, parent: parent.id });
            voiceChannels[name] = channel.id;
        }
    }
    return { categories, textChannels, voiceChannels };
}
async function generateProfessionalServer(guild, withPanels = true) {
    const roles = await generateProfessionalRoles(guild);
    const result = await generateProfessionalChannels(guild, roles);
    (0, config_1.updateGuildConfig)(guild.id, (draft) => {
        draft.logs.enabled = true;
        draft.logs.channelId = result.textChannels["📋・logs"];
        draft.tickets.categoryId = result.categories.support?.id;
        draft.tickets.supportRoleId = roles.support?.id;
        draft.verification.enabled = true;
        draft.verification.roleId = roles.verified?.id;
        draft.verification.channelId = result.textChannels["✅・verificacao"];
        draft.welcome.enabled = true;
        draft.welcome.channelId = result.textChannels["👋・boas-vindas"];
        draft.welcome.autoRoleId = roles.member?.id;
        draft.automod.enabled = true;
        draft.security.antiFlood.enabled = true;
        draft.security.antiRaid.enabled = true;
    });
    if (withPanels) {
        const ticket = await guild.channels.fetch(result.textChannels["🎫・abrir-ticket"]).catch(() => null);
        const verification = await guild.channels.fetch(result.textChannels["✅・verificacao"]).catch(() => null);
        if (ticket?.isTextBased())
            await ticket.send((0, tickets_1.buildTicketPanel)()).catch(() => undefined);
        if (verification?.isTextBased())
            await verification.send((0, verification_1.buildVerificationPanel)()).catch(() => undefined);
    }
    return { roles, ...result };
}
