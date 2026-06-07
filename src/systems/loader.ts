import fs from "fs";
import path from "path";
import { ExtendedClient } from "../structs/ExtendedClient";
import { Command } from "../structs/types/commands";
import { BotEvent } from "../structs/types/events";

export type LoadResult = {
  commands?: number;
  aliases?: number;
  events?: number;
};

function listCodeFiles(folder: string) {
  if (!fs.existsSync(folder)) return [];
  return fs
    .readdirSync(folder)
    .filter((file) => file.endsWith(".ts") || file.endsWith(".js"));
}

function clearHotReloadCache() {
  const roots = [
    path.resolve(__dirname, "..", "commands"),
    path.resolve(__dirname, "..", "events"),
    path.resolve(__dirname, "..", "systems")
  ];

  for (const cachedPath of Object.keys(require.cache)) {
    if (roots.some((root) => cachedPath.startsWith(root))) {
      delete require.cache[cachedPath];
    }
  }
}

function loadFreshModule<T>(filePath: string): T {
  const resolved = require.resolve(filePath);
  delete require.cache[resolved];
  return require(resolved) as T;
}

export async function loadCommands(client: ExtendedClient, fresh = false): Promise<LoadResult> {
  if (fresh) clearHotReloadCache();
  client.commands.clear();

  const commandsPath = path.join(__dirname, "..", "commands");
  const commandFiles = listCodeFiles(commandsPath);
  let commands = 0;
  let aliases = 0;

  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const commandModule = loadFreshModule<{ command?: Command }>(filePath);
    const command = commandModule.command;

    if (!command?.name) continue;

    client.commands.set(command.name, command);
    commands += 1;

    for (const alias of command.aliases ?? []) {
      client.commands.set(alias, command);
      aliases += 1;
    }

    console.log(`[OK] Comando carregado: ${command.name}`);
  }

  return { commands, aliases };
}

export function unloadEvents(client: ExtendedClient) {
  for (const loaded of client.loadedEvents) {
    client.off(String(loaded.name), loaded.listener);
  }
  client.loadedEvents = [];
}

export async function loadEvents(client: ExtendedClient, options: { fresh?: boolean; includeReady?: boolean } = {}): Promise<LoadResult> {
  if (options.fresh) clearHotReloadCache();
  unloadEvents(client);

  const eventsPath = path.join(__dirname, "..", "events");
  const eventFiles = listCodeFiles(eventsPath);
  let events = 0;

  for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);
    const eventModule = loadFreshModule<{ event?: BotEvent }>(filePath);
    const event = eventModule.event;

    if (!event?.name) continue;
    if (options.includeReady === false && event.name === "ready") continue;

    const execute = event.execute as (
      bot: ExtendedClient,
      ...args: unknown[]
    ) => Promise<void> | void;
    const listener = (...args: unknown[]) => execute(client, ...args);

    if (event.once) {
      client.once(event.name, listener);
    } else {
      client.on(event.name, listener);
    }

    client.loadedEvents.push({ name: event.name, listener });
    events += 1;
    console.log(`[OK] Evento carregado: ${String(event.name)}`);
  }

  return { events };
}

export async function reloadCommands(client: ExtendedClient) {
  return loadCommands(client, true);
}

export async function reloadEvents(client: ExtendedClient) {
  return loadEvents(client, { fresh: true, includeReady: false });
}
