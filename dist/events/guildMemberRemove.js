"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const counters_1 = require("../systems/counters");
const logs_1 = require("../systems/logs");
exports.event = {
    name: "guildMemberRemove",
    async execute(_client, member) {
        await (0, counters_1.updateCounters)(member.guild);
        await (0, logs_1.sendGuildLog)(member.guild, { title: "Membro saiu", description: `${member.user.tag} saiu do servidor.`, color: 0xff4d4d });
    }
};
