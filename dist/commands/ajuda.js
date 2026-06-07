"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
const groups = [
    { name: "Core", commands: ["menu", "setup", "gerar", "embed", "ping", "prefixo", "id", "call", "saircall"] },
    { name: "Moderacao", commands: ["mod", "cargo", "cl", "reload", "logs", "automod", "seguranca", "autoapagar", "lock", "unlock", "slowmode"] },
    { name: "Comunidade", commands: ["boasvindas", "verificacao", "contadores", "comunidade", "perfil", "avatar", "banner", "userinfo", "serverinfo", "servericon", "roleinfo", "canalinfo", "afk"] },
    { name: "Loja e suporte", commands: ["ticket", "loja", "anuncio", "instagram", "emoji", "say", "dm", "enquete", "sorteio"] }
];
exports.command = {
    name: "ajuda",
    aliases: ["help", "comandos"],
    description: "Mostra os comandos do bot por categoria.",
    usage: "mk!ajuda [comando]",
    async execute(message, args, client) {
        const prefix = message.guild ? (0, config_1.getGuildConfig)(message.guild.id).prefix : process.env.PREFIX || "mk!";
        const commandName = args[0]?.toLowerCase();
        if (commandName) {
            const found = client.commands.get(commandName);
            if (!found) {
                await message.reply("Comando nao encontrado.");
                return;
            }
            const embed = new discord_js_1.EmbedBuilder()
                .setColor("#7b2cff")
                .setTitle(`${prefix}${found.name}`)
                .setDescription(found.description)
                .addFields({ name: "Uso", value: `\`${found.usage ?? `${prefix}${found.name}`}\`` }, { name: "Aliases", value: found.aliases?.length ? found.aliases.join(", ") : "Nenhum" });
            await message.reply({ embeds: [embed] });
            return;
        }
        const embed = new discord_js_1.EmbedBuilder()
            .setColor("#7b2cff")
            .setTitle("Central de Comandos")
            .setDescription(`Prefixo atual: \`${prefix}\`\nUse \`${prefix}ajuda <comando>\` para detalhes.`)
            .addFields(groups.map((group) => ({ name: group.name, value: group.commands.filter((item) => client.commands.has(item)).map((item) => `\`${prefix}${item}\``).join(", ") || "Nenhum" })))
            .setFooter({ text: "Makima Bot - profissional" });
        await message.reply({ embeds: [embed] });
    }
};
