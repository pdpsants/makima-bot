import { EmbedBuilder, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { reloadCommands, reloadEvents } from "../systems/loader";

export const command: Command = {
  name: "reload",
  aliases: ["recarregar", "atualizar", "hotreload"],
  description: "Recarrega comandos e eventos sem reiniciar o bot no terminal.",
  usage: "mk!reload [comandos|eventos|tudo]",
  guildOnly: true,
  permissions: [PermissionFlagsBits.Administrator],
  async execute(message, args, client) {
    const mode = args[0]?.toLowerCase() ?? "tudo";
    const startedAt = Date.now();

    if (!["comandos", "commands", "cmd", "eventos", "events", "evt", "tudo", "all"].includes(mode)) {
      await message.reply("Use `mk!reload comandos`, `mk!reload eventos` ou `mk!reload tudo`.");
      return;
    }

    const results: string[] = [];

    if (["comandos", "commands", "cmd", "tudo", "all"].includes(mode)) {
      const result = await reloadCommands(client);
      results.push(`${result.commands ?? 0} comandos e ${result.aliases ?? 0} aliases`);
    }

    if (["eventos", "events", "evt", "tudo", "all"].includes(mode)) {
      const result = await reloadEvents(client);
      results.push(`${result.events ?? 0} eventos`);
    }

    const embed = new EmbedBuilder()
      .setColor("#7b2cff")
      .setTitle("Bot atualizado")
      .setDescription(results.join("\n"))
      .setFooter({ text: `Tempo: ${Date.now() - startedAt}ms` })
      .setTimestamp();

    await message.reply({ embeds: [embed] });
  }
};
