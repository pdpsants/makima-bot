import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"guildBanAdd"> = {
  name: "guildBanAdd",
  async execute(_client, ban) {
    await sendGuildLog(ban.guild, {
      title: "Usuario banido",
      description: `${ban.user.tag} (${ban.user.id}) foi banido.\nMotivo: ${ban.reason ?? "Nao informado"}`,
      color: 0xed4245
    });
  }
};
