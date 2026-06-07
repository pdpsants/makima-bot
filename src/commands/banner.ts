import { EmbedBuilder } from "discord.js";
import { Command } from "../structs/types/commands";

export const command: Command = {
  name: "banner",
  aliases: ["capa"],
  description: "Mostra o banner de um usuario, quando ele tiver um.",
  usage: "mk!banner [@usuario]",
  async execute(message, _args, client) {
    const baseUser = message.mentions.users.first() ?? message.author;
    const user = await client.users.fetch(baseUser.id, { force: true }).catch(() => baseUser);
    const banner = user.bannerURL({ size: 1024 });

    if (!banner) {
      await message.reply("Esse usuario nao possui banner publico.");
      return;
    }

    const embed = new EmbedBuilder()
      .setColor("#7b2cff")
      .setTitle(`Banner de ${user.username}`)
      .setImage(banner)
      .setDescription(`[Abrir imagem](${banner})`);
    await message.reply({ embeds: [embed] });
  }
};
