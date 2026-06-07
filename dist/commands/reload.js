"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const loader_1 = require("../systems/loader");
exports.command = {
    name: "reload",
    aliases: ["recarregar", "atualizar", "hotreload"],
    description: "Recarrega comandos e eventos sem reiniciar o bot no terminal.",
    usage: "mk!reload [comandos|eventos|tudo]",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.Administrator],
    async execute(message, args, client) {
        const mode = args[0]?.toLowerCase() ?? "tudo";
        const startedAt = Date.now();
        if (!["comandos", "commands", "cmd", "eventos", "events", "evt", "tudo", "all"].includes(mode)) {
            await message.reply("Use `mk!reload comandos`, `mk!reload eventos` ou `mk!reload tudo`.");
            return;
        }
        const results = [];
        if (["comandos", "commands", "cmd", "tudo", "all"].includes(mode)) {
            const result = await (0, loader_1.reloadCommands)(client);
            results.push(`${result.commands ?? 0} comandos e ${result.aliases ?? 0} aliases`);
        }
        if (["eventos", "events", "evt", "tudo", "all"].includes(mode)) {
            const result = await (0, loader_1.reloadEvents)(client);
            results.push(`${result.events ?? 0} eventos`);
        }
        const embed = new discord_js_1.EmbedBuilder()
            .setColor("#7b2cff")
            .setTitle("Bot atualizado")
            .setDescription(results.join("\n"))
            .setFooter({ text: `Tempo: ${Date.now() - startedAt}ms` })
            .setTimestamp();
        await message.reply({ embeds: [embed] });
    }
};
