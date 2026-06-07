"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
function timeTag(timestamp) {
    return `<t:${Math.floor(timestamp / 1000)}:F>`;
}
exports.command = {
    name: "roleinfo",
    aliases: ["cargoinfo"],
    description: "Mostra detalhes de um cargo.",
    usage: "mk!roleinfo @cargo",
    guildOnly: true,
    async execute(message, args) {
        if (!message.guild)
            return;
        const rawId = args[0]?.replace(/[<@&>]/g, "");
        const search = args.join(" ").toLowerCase();
        const role = message.mentions.roles.first()
            ?? (rawId ? message.guild.roles.cache.get(rawId) : undefined)
            ?? message.guild.roles.cache.find((item) => item.name.toLowerCase() === search);
        if (!role) {
            await message.reply("Use `mk!roleinfo @cargo` ou informe o nome/id do cargo.");
            return;
        }
        const embed = new discord_js_1.EmbedBuilder()
            .setColor(role.color || 0x7b2cff)
            .setTitle(`Cargo: ${role.name}`)
            .addFields({ name: "ID", value: role.id, inline: true }, { name: "Membros", value: `${role.members.size}`, inline: true }, { name: "Posicao", value: `${role.position}`, inline: true }, { name: "Cor", value: role.hexColor, inline: true }, { name: "Mencionavel", value: role.mentionable ? "Sim" : "Nao", inline: true }, { name: "Criado em", value: timeTag(role.createdTimestamp), inline: false });
        await message.reply({ embeds: [embed] });
    }
};
