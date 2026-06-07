"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const discord_js_1 = require("discord.js");
const menu_1 = require("../systems/menu");
const tickets_1 = require("../systems/tickets");
const verification_1 = require("../systems/verification");
exports.event = {
    name: "interactionCreate",
    async execute(_client, interaction) {
        if (!interaction.guild)
            return;
        if (interaction.isStringSelectMenu() && interaction.customId === "main:select") {
            await interaction.reply({ embeds: [(0, menu_1.buildMenuPage)(interaction.guild.id, interaction.values[0] ?? "help")], ephemeral: true });
            return;
        }
        if (!interaction.isButton())
            return;
        if (interaction.customId === "main:help") {
            await interaction.reply({ embeds: [(0, menu_1.buildMenuPage)(interaction.guild.id, "help")], ephemeral: true });
            return;
        }
        if (interaction.customId === "main:status") {
            await interaction.reply({ embeds: [(0, menu_1.buildStatusPage)(interaction.guild.id)], ephemeral: true });
            return;
        }
        if (interaction.customId === "verification:grant") {
            const member = await interaction.guild.members.fetch(interaction.user.id).catch(() => null);
            if (!member) {
                await interaction.reply({ content: "Nao consegui carregar seu membro.", ephemeral: true });
                return;
            }
            const result = await (0, verification_1.grantVerificationRole)(member).catch(() => "Nao consegui aplicar o cargo. Confira minha hierarquia.");
            await interaction.reply({ content: result, ephemeral: true });
            return;
        }
        if (interaction.customId === "ticket:create") {
            const channel = await (0, tickets_1.createTicketChannel)(interaction.guild, interaction.user, "Ticket aberto pelo painel");
            await interaction.reply({ content: `Ticket criado: ${channel}`, ephemeral: true });
            return;
        }
        if (interaction.customId === "ticket:close") {
            if (interaction.channel?.type !== discord_js_1.ChannelType.GuildText)
                return;
            const canClose = interaction.memberPermissions?.has(discord_js_1.PermissionFlagsBits.ManageChannels) ?? false;
            const isOwner = interaction.channel.topic?.includes(`ticket-owner:${interaction.user.id}`);
            if (!canClose && !isOwner) {
                await interaction.reply({ content: "Apenas o dono do ticket ou equipe pode fechar.", ephemeral: true });
                return;
            }
            await interaction.reply({ content: "Fechando ticket...", ephemeral: true });
            await (0, tickets_1.closeTicketChannel)(interaction.guild, interaction.channel, interaction.user, "Fechado pelo botao");
        }
    }
};
