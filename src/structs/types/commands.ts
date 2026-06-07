import { Message, PermissionResolvable } from "discord.js";
import type { ExtendedClient } from "../ExtendedClient";

export type Command = {
  name: string;
  aliases?: string[];
  description: string;
  usage?: string;
  guildOnly?: boolean;
  permissions?: PermissionResolvable[];
  execute: (
    message: Message,
    args: string[],
    client: ExtendedClient
  ) => Promise<void> | void;
};
