"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "guildBanRemove",
    async execute(_client, ban) {
        await (0, logs_1.sendGuildLog)(ban.guild, {
            title: "Usuario desbanido",
            description: `${ban.user.tag} (${ban.user.id}) foi removido da lista de banimentos.`,
            color: 0x57f287
        });
    }
};
