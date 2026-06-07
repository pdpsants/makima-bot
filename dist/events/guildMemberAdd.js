"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const counters_1 = require("../systems/counters");
const logs_1 = require("../systems/logs");
const security_1 = require("../systems/security");
const welcome_1 = require("../systems/welcome");
exports.event = {
    name: "guildMemberAdd",
    async execute(_client, member) {
        await (0, security_1.handleAntiRaid)(member);
        await (0, counters_1.updateCounters)(member.guild);
        await (0, welcome_1.sendWelcome)(member);
        await (0, logs_1.sendGuildLog)(member.guild, { title: "Membro entrou", description: `${member.user.tag} entrou no servidor.`, color: 0x2cff8f });
    }
};
