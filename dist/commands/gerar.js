"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const serverBuilder_1 = require("../systems/serverBuilder");
const tickets_1 = require("../systems/tickets");
const verification_1 = require("../systems/verification");
function count(value, singular, plural) {
    return `${value} ${value === 1 ? singular : plural}`;
}
exports.command = {
    name: "gerar",
    aliases: ["generate", "estrutura", "template"],
    description: "Gera estrutura profissional com categorias, cargos, canais e paineis.",
    usage: "mk!gerar tudo | cargos | categorias | canais | paineis",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild, discord_js_1.PermissionFlagsBits.ManageChannels, discord_js_1.PermissionFlagsBits.ManageRoles],
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase() ?? "status";
        if (sub === "status") {
            await message.reply({ embeds: [new discord_js_1.EmbedBuilder().setColor("#7b2cff").setTitle("Gerador Profissional").setDescription("Use `mk!gerar tudo`, `mk!gerar cargos`, `mk!gerar categorias`, `mk!gerar canais` ou `mk!gerar paineis`.")] });
            return;
        }
        if (["cargos", "roles"].includes(sub)) {
            const roles = await (0, serverBuilder_1.generateProfessionalRoles)(message.guild);
            await message.reply(`Cargos prontos: ${count(Object.keys(roles).length, "cargo", "cargos")}.`);
            return;
        }
        if (["categorias", "cats"].includes(sub)) {
            const roles = await (0, serverBuilder_1.generateProfessionalRoles)(message.guild);
            const categories = await (0, serverBuilder_1.generateProfessionalCategories)(message.guild, roles);
            await message.reply(`Categorias prontas: ${count(Object.keys(categories).length, "categoria", "categorias")}.`);
            return;
        }
        if (["canais", "channels"].includes(sub)) {
            const roles = await (0, serverBuilder_1.generateProfessionalRoles)(message.guild);
            const result = await (0, serverBuilder_1.generateProfessionalChannels)(message.guild, roles);
            await message.reply(`Canais prontos: ${count(Object.keys(result.textChannels).length, "texto", "textos")} e ${count(Object.keys(result.voiceChannels).length, "call", "calls")}.`);
            return;
        }
        if (["tudo", "full", "premium", "profissional"].includes(sub)) {
            const result = await (0, serverBuilder_1.generateProfessionalServer)(message.guild, true);
            await message.reply(`Estrutura criada: ${count(Object.keys(result.roles).length, "cargo", "cargos")}, ${count(Object.keys(result.categories).length, "categoria", "categorias")}, ${count(Object.keys(result.textChannels).length, "canal", "canais")}.`);
            return;
        }
        if (["paineis", "panels"].includes(sub)) {
            const ticket = message.guild.channels.cache.find((channel) => channel.type === discord_js_1.ChannelType.GuildText && channel.name.includes("abrir-ticket"));
            const verification = message.guild.channels.cache.find((channel) => channel.type === discord_js_1.ChannelType.GuildText && channel.name.includes("verificacao"));
            if (ticket?.isTextBased())
                await ticket.send((0, tickets_1.buildTicketPanel)());
            if (verification?.isTextBased())
                await verification.send((0, verification_1.buildVerificationPanel)());
            await message.reply("Paineis enviados.");
            return;
        }
        await message.reply("Use `mk!gerar status`.");
    }
};
