import { ClientEvents } from "discord.js";
import type { ExtendedClient } from "../ExtendedClient";

export type BotEvent<K extends keyof ClientEvents = keyof ClientEvents> = {
  name: K;
  once?: boolean;
  execute: (
    client: ExtendedClient,
    ...args: ClientEvents[K]
  ) => Promise<void> | void;
};
