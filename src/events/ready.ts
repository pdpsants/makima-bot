import { ActivityType } from "discord.js";
import { BotEvent } from "../structs/types/events";
import { updateCounters } from "../systems/counters";

export const event: BotEvent<"ready"> = {
  name: "ready",
  once: true,
  async execute(client) {
    console.log(`[OK] Logado como ${client.user?.tag}`);
    client.user?.setPresence({
      activities: [{ name: "prefixo mk!", type: ActivityType.Streaming, url: "https://www.twitch.tv/makimabot" }],
      status: "online"
    });
    for (const guild of client.guilds.cache.values()) await updateCounters(guild);
  }
};
