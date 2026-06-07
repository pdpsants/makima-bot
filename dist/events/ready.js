"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const discord_js_1 = require("discord.js");
const counters_1 = require("../systems/counters");
exports.event = {
    name: "ready",
    once: true,
    async execute(client) {
        console.log(`[OK] Logado como ${client.user?.tag}`);
        client.user?.setPresence({
            activities: [{ name: "prefixo mk!", type: discord_js_1.ActivityType.Streaming, url: "https://www.twitch.tv/makimabot" }],
            status: "online"
        });
        for (const guild of client.guilds.cache.values())
            await (0, counters_1.updateCounters)(guild);
    }
};
