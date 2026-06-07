"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const tickets_1 = require("../systems/tickets");
const config_1 = require("../systems/config");
exports.command = {
    name: "ticket",
    aliases: ["tickets", "suporte"],
    description: "Sistema de atendimento por tickets.",
    usage: "mk!ticket abrir | painel #canal | cargo @role | fechar",
    guildOnly: true,
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase() ?? "abrir";
        if (sub === "abrir") {
            const channel = await (0, tickets_1.createTicketChannel)(message.guild, message.author, args.slice(1).join(" ") || "Atendimento");
            await message.reply(`Ticket aberto: ${channel}`);
            return;
        }
        if (sub === "fechar") {
            if (message.channel.type !== discord_js_1.ChannelType.GuildText)
                return;
            const ownerId = (0, tickets_1.getTicketOwnerId)(message.guild.id, message.channel.id);
            const canClose = message.member?.permissions.has(discord_js_1.PermissionFlagsBits.ManageChannels) || ownerId === message.author.id;
            if (!canClose) {
                await message.reply("Apenas o dono do ticket ou a equipe pode fechar.");
                return;
            }
            await (0, tickets_1.closeTicketChannel)(message.guild, message.channel, message.author);
            return;
        }
        if (!message.member?.permissions.has(discord_js_1.PermissionFlagsBits.ManageChannels)) {
            await message.reply("Voce precisa de Gerenciar Canais para configurar tickets.");
            return;
        }
        if (sub === "painel") {
            const channel = message.mentions.channels.first() ?? message.channel;
            if (channel.type !== discord_js_1.ChannelType.GuildText)
                return;
            await channel.send((0, tickets_1.buildTicketPanel)());
            await message.reply(`Painel enviado em ${channel}.`);
            return;
        }
        if (sub === "cargo") {
            const role = message.mentions.roles.first();
            if (!role) {
                await message.reply("Marque o cargo da equipe.");
                return;
            }
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.tickets.supportRoleId = role.id; });
            await message.reply(`Cargo de suporte definido como ${role}.`);
            return;
        }
        await message.reply("Use `mk!ticket abrir`, `mk!ticket painel #canal`, `mk!ticket cargo @role` ou `mk!ticket fechar`.");
    }
};
