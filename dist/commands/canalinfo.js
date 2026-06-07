"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
function timeTag(timestamp) {
    return timestamp ? `<t:${Math.floor(timestamp / 1000)}:F>` : "Desconhecido";
}
exports.command = {
    name: "canalinfo",
    aliases: ["channelinfo", "ci"],
    description: "Mostra detalhes do canal atual ou mencionado.",
    usage: "mk!canalinfo [#canal]",
    guildOnly: true,
    async execute(message) {
        if (!message.guild)
            return;
        const channel = message.mentions.channels.first() ?? message.channel;
        const parentName = "parent" in channel && channel.parent ? channel.parent.name : "Nenhuma";
        const name = "name" in channel ? channel.name : "Canal";
        const embed = new discord_js_1.EmbedBuilder()
            .setColor("#7b2cff")
            .setTitle(`Canal: ${name}`)
            .addFields({ name: "ID", value: channel.id, inline: true }, { name: "Tipo", value: `${channel.type}`, inline: true }, { name: "Categoria", value: parentName, inline: true }, { name: "Criado em", value: timeTag(channel.createdTimestamp), inline: false });
        await message.reply({ embeds: [embed] });
    }
};
