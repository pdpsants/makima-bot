"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildTicketPanel = buildTicketPanel;
exports.getTicketOwnerId = getTicketOwnerId;
exports.createTicketChannel = createTicketChannel;
exports.closeTicketChannel = closeTicketChannel;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
const logs_1 = require("./logs");
function ticketName(username) {
    return `ticket-${username}`.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").slice(0, 90);
}
function buildTicketPanel() {
    const embed = new discord_js_1.EmbedBuilder()
        .setColor(0x2cff8f)
        .setTitle("Central de atendimento")
        .setDescription("Clique no botao abaixo para abrir um ticket com a equipe.");
    const row = new discord_js_1.ActionRowBuilder().addComponents(new discord_js_1.ButtonBuilder().setCustomId("ticket:create").setLabel("Abrir ticket").setStyle(discord_js_1.ButtonStyle.Success));
    return { embeds: [embed], components: [row] };
}
function buildTicketControls() {
    return new discord_js_1.ActionRowBuilder().addComponents(new discord_js_1.ButtonBuilder().setCustomId("ticket:close").setLabel("Fechar ticket").setStyle(discord_js_1.ButtonStyle.Danger));
}
function getTicketOwnerId(guildId, channelId) {
    const config = (0, config_1.getGuildConfig)(guildId);
    return Object.entries(config.tickets.open).find(([, openChannelId]) => openChannelId === channelId)?.[0];
}
async function createTicketChannel(guild, user, reason = "Atendimento") {
    const config = (0, config_1.getGuildConfig)(guild.id);
    const existingId = config.tickets.open[user.id];
    if (existingId) {
        const existing = await guild.channels.fetch(existingId).catch(() => null);
        if (existing?.type === discord_js_1.ChannelType.GuildText)
            return existing;
    }
    const overwrites = [
        { id: guild.roles.everyone.id, deny: [discord_js_1.PermissionFlagsBits.ViewChannel] },
        { id: user.id, allow: [discord_js_1.PermissionFlagsBits.ViewChannel, discord_js_1.PermissionFlagsBits.SendMessages, discord_js_1.PermissionFlagsBits.ReadMessageHistory] }
    ];
    if (config.tickets.supportRoleId) {
        overwrites.push({
            id: config.tickets.supportRoleId,
            allow: [discord_js_1.PermissionFlagsBits.ViewChannel, discord_js_1.PermissionFlagsBits.SendMessages, discord_js_1.PermissionFlagsBits.ReadMessageHistory]
        });
    }
    const channel = await guild.channels.create({
        name: ticketName(user.username),
        type: discord_js_1.ChannelType.GuildText,
        parent: config.tickets.categoryId,
        topic: `ticket-owner:${user.id}`,
        permissionOverwrites: overwrites
    });
    (0, config_1.updateGuildConfig)(guild.id, (draft) => {
        draft.tickets.open[user.id] = channel.id;
    });
    await channel.send({
        content: config.tickets.supportRoleId ? `<@&${config.tickets.supportRoleId}>` : undefined,
        embeds: [new discord_js_1.EmbedBuilder().setColor(0x2cff8f).setTitle("Ticket aberto").setDescription(`Responsavel: ${user}\nMotivo: ${reason}\nExplique o pedido com detalhes.`).setTimestamp()],
        components: [buildTicketControls()]
    });
    await (0, logs_1.sendGuildLog)(guild, { title: "Ticket aberto", description: `${user.tag} abriu ${channel}.`, color: 0x2cff8f });
    return channel;
}
async function closeTicketChannel(guild, channel, closedBy, reason = "Ticket fechado") {
    const ownerId = getTicketOwnerId(guild.id, channel.id);
    (0, config_1.updateGuildConfig)(guild.id, (draft) => {
        if (ownerId)
            delete draft.tickets.open[ownerId];
    });
    await (0, logs_1.sendGuildLog)(guild, { title: "Ticket fechado", description: `${closedBy.tag} fechou ${channel.name}. Motivo: ${reason}`, color: 0xff4d4d });
    await channel.send("Ticket fechado. Este canal sera apagado em alguns segundos.").catch(() => undefined);
    setTimeout(() => channel.delete(reason).catch(() => undefined), 3000);
}
