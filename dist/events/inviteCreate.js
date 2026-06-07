"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "inviteCreate",
    async execute(client, invite) {
        const guild = invite.guild?.id ? client.guilds.cache.get(invite.guild.id) ?? await client.guilds.fetch(invite.guild.id).catch(() => null) : null;
        await (0, logs_1.sendGuildLog)(guild, {
            title: "Convite criado",
            description: `Codigo: ${invite.code}\nCanal: ${invite.channel ?? "desconhecido"}\nUsos maximos: ${invite.maxUses || "ilimitado"}`,
            color: 0x57f287
        });
    }
};
