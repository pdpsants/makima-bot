"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
exports.command = {
    name: "perfil",
    aliases: ["profile"],
    description: "Mostra perfil do membro.",
    usage: "mk!perfil [@membro]",
    guildOnly: true,
    async execute(message) {
        if (!message.guild)
            return;
        const member = message.mentions.members?.first() ?? message.member;
        if (!member)
            return;
        const instagram = (0, config_1.getGuildConfig)(message.guild.id).instagram.profiles[member.id];
        await message.reply({ embeds: [new discord_js_1.EmbedBuilder().setColor("#7b2cff").setTitle(`Perfil de ${member.user.username}`).setThumbnail(member.user.displayAvatarURL()).addFields({ name: "Conta criada", value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:D>`, inline: true }, { name: "Entrou", value: member.joinedTimestamp ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:D>` : "Nao encontrado", inline: true }, { name: "Instagram", value: instagram ? `https://instagram.com/${instagram}` : "Nao salvo" })] });
    }
};
