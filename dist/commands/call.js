"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const voice_1 = require("@discordjs/voice");
const logs_1 = require("../systems/logs");
exports.command = {
    name: "call",
    aliases: ["entrarcall", "join", "conectar", "voz"],
    description: "Conecta o bot na call onde voce esta.",
    usage: "mk!call",
    guildOnly: true,
    async execute(message) {
        if (!message.guild || !message.member)
            return;
        const voiceChannel = message.member.voice.channel;
        if (!voiceChannel) {
            await message.reply("Entra em uma call primeiro e usa `mk!call` de novo.");
            return;
        }
        const botMember = message.guild.members.me ?? await message.guild.members.fetchMe().catch(() => null);
        const permissions = botMember ? voiceChannel.permissionsFor(botMember) : null;
        if (!permissions?.has(discord_js_1.PermissionFlagsBits.Connect)) {
            await message.reply("Nao tenho permissao para conectar nessa call.");
            return;
        }
        const connection = (0, voice_1.joinVoiceChannel)({
            channelId: voiceChannel.id,
            guildId: message.guild.id,
            adapterCreator: message.guild.voiceAdapterCreator,
            selfDeaf: true,
            selfMute: false
        });
        try {
            await (0, voice_1.entersState)(connection, voice_1.VoiceConnectionStatus.Ready, 15_000);
            const embed = new discord_js_1.EmbedBuilder()
                .setColor("#7b2cff")
                .setTitle("Conectado na call")
                .setDescription(`Entrei em ${voiceChannel}.`)
                .setFooter({ text: "Use mk!saircall para desconectar." });
            await message.reply({ embeds: [embed] });
            await (0, logs_1.sendGuildLog)(message.guild, { title: "Bot conectado na call", description: `${message.author.tag} conectou o bot em ${voiceChannel}.`, color: 0x7b2cff });
        }
        catch {
            connection.destroy();
            await message.reply("Tentei entrar na call, mas a conexao nao ficou pronta. Confere minhas permissoes e tenta novamente.");
        }
    }
};
