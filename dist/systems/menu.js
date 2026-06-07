"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildMainMenu = buildMainMenu;
exports.buildMenuPage = buildMenuPage;
exports.buildStatusPage = buildStatusPage;
const discord_js_1 = require("discord.js");
const config_1 = require("./config");
function buildMainMenu(prefix) {
    const embed = new discord_js_1.EmbedBuilder()
        .setColor("#7b2cff")
        .setTitle("Painel Interativo")
        .setDescription("Use os botoes e o menu para acessar os sistemas principais.")
        .addFields({ name: "Gerador", value: `\`${prefix}gerar tudo\``, inline: true }, { name: "Embeds", value: `\`${prefix}embed canais\``, inline: true }, { name: "Suporte", value: "Abra tickets pelo botao.", inline: true }, { name: "Staff", value: `Setup, logs, automod e moderacao pelo prefixo \`${prefix}\`.` })
        .setFooter({ text: "Makima Bot - menu profissional" });
    const buttons = new discord_js_1.ActionRowBuilder().addComponents(new discord_js_1.ButtonBuilder().setCustomId("ticket:create").setLabel("Abrir ticket").setStyle(discord_js_1.ButtonStyle.Success), new discord_js_1.ButtonBuilder().setCustomId("verification:grant").setLabel("Verificar").setStyle(discord_js_1.ButtonStyle.Primary), new discord_js_1.ButtonBuilder().setCustomId("main:help").setLabel("Comandos").setStyle(discord_js_1.ButtonStyle.Secondary), new discord_js_1.ButtonBuilder().setCustomId("main:status").setLabel("Status").setStyle(discord_js_1.ButtonStyle.Secondary));
    const select = new discord_js_1.ActionRowBuilder().addComponents(new discord_js_1.StringSelectMenuBuilder()
        .setCustomId("main:select")
        .setPlaceholder("Escolha uma area")
        .addOptions(new discord_js_1.StringSelectMenuOptionBuilder().setLabel("Gerador").setDescription("Cargos, categorias, canais e paineis.").setValue("generate"), new discord_js_1.StringSelectMenuOptionBuilder().setLabel("Embeds").setDescription("Mensagens profissionais para canais.").setValue("embeds"), new discord_js_1.StringSelectMenuOptionBuilder().setLabel("Tickets").setDescription("Atendimento e suporte.").setValue("tickets"), new discord_js_1.StringSelectMenuOptionBuilder().setLabel("Loja").setDescription("Produtos e pedidos.").setValue("shop"), new discord_js_1.StringSelectMenuOptionBuilder().setLabel("Seguranca").setDescription("Automod, anti-flood e anti-raid.").setValue("security"), new discord_js_1.StringSelectMenuOptionBuilder().setLabel("Staff").setDescription("Moderacao, logs e setup.").setValue("staff")));
    return { embeds: [embed], components: [buttons, select] };
}
function buildMenuPage(guildId, page) {
    const prefix = (0, config_1.getGuildConfig)(guildId).prefix;
    const embed = new discord_js_1.EmbedBuilder().setColor("#7b2cff").setTimestamp();
    const pages = {
        generate: { title: "Gerador", description: "Crie estrutura profissional automaticamente.", commands: `${prefix}gerar tudo\n${prefix}gerar cargos\n${prefix}gerar categorias\n${prefix}gerar canais\n${prefix}gerar paineis` },
        embeds: { title: "Embeds", description: "Crie embeds para canais.", commands: `${prefix}embed ajuda\n${prefix}embed modelos\n${prefix}embed canais` },
        tickets: { title: "Tickets", description: "Atendimento com botoes.", commands: `${prefix}ticket abrir\n${prefix}ticket painel #canal\n${prefix}ticket cargo @Suporte` },
        shop: { title: "Loja", description: "Produtos e pedidos com ticket.", commands: `${prefix}loja\n${prefix}loja add Nome | 99.90 | descricao\n${prefix}loja comprar <id>` },
        security: { title: "Seguranca", description: "Protecao automatica.", commands: `${prefix}automod status\n${prefix}seguranca status\n${prefix}logs #canal` },
        staff: { title: "Staff", description: "Ferramentas administrativas.", commands: `${prefix}setup rapido\n${prefix}mod\n${prefix}cl 20\n${prefix}anuncio #canal | Titulo | Mensagem` }
    };
    const pageData = pages[page] ?? { title: "Comandos", description: "Use a central de ajuda.", commands: `${prefix}ajuda` };
    return embed.setTitle(pageData.title).setDescription(pageData.description).addFields({ name: "Comandos", value: pageData.commands.split("\n").map((item) => `\`${item}\``).join("\n") });
}
function buildStatusPage(guildId) {
    const config = (0, config_1.getGuildConfig)(guildId);
    return new discord_js_1.EmbedBuilder()
        .setColor("#7b2cff")
        .setTitle("Status do Bot")
        .addFields({ name: "Prefixo", value: `\`${config.prefix}\``, inline: true }, { name: "Autoapagar", value: config.commands.deleteAfterUse ? "Ativo" : "Off", inline: true }, { name: "Logs", value: config.logs.enabled ? "Ativo" : "Off", inline: true }, { name: "Automod", value: config.automod.enabled ? "Ativo" : "Off", inline: true }, { name: "Anti-flood", value: config.security.antiFlood.enabled ? "Ativo" : "Off", inline: true }, { name: "Anti-raid", value: config.security.antiRaid.enabled ? "Ativo" : "Off", inline: true });
}
