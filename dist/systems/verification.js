"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildVerificationPanel = buildVerificationPanel;
exports.grantVerificationRole = grantVerificationRole;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
const logs_1 = require("./logs");
function buildVerificationPanel() {
    const embed = new discord_js_1.EmbedBuilder().setColor(0x7b2cff).setTitle("Verificacao").setDescription("Clique no botao abaixo para liberar seu acesso ao servidor.");
    const row = new discord_js_1.ActionRowBuilder().addComponents(new discord_js_1.ButtonBuilder().setCustomId("verification:grant").setLabel("Verificar").setStyle(discord_js_1.ButtonStyle.Primary));
    return { embeds: [embed], components: [row] };
}
async function grantVerificationRole(member) {
    const config = (0, config_1.getGuildConfig)(member.guild.id);
    if (!config.verification.enabled || !config.verification.roleId)
        return "A verificacao ainda nao foi configurada.";
    if (member.roles.cache.has(config.verification.roleId))
        return "Voce ja esta verificado.";
    await member.roles.add(config.verification.roleId);
    await (0, logs_1.sendGuildLog)(member.guild, { title: "Membro verificado", description: `${member.user.tag} recebeu o cargo de verificacao.`, color: 0x2cff8f });
    return "Verificacao concluida. Acesso liberado.";
}
