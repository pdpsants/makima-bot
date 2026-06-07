"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "guildBanAdd",
    async execute(_client, ban) {
        await (0, logs_1.sendGuildLog)(ban.guild, {
            title: "Usuario banido",
            description: `${ban.user.tag} (${ban.user.id}) foi banido.\nMotivo: ${ban.reason ?? "Nao informado"}`,
            color: 0xed4245
        });
    }
};
