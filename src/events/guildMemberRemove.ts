import { BotEvent } from "../structs/types/events";
import { updateCounters } from "../systems/counters";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"guildMemberRemove"> = {
  name: "guildMemberRemove",
  async execute(_client, member) {
    await updateCounters(member.guild);
    await sendGuildLog(member.guild, { title: "Membro saiu", description: `${member.user.tag} saiu do servidor.`, color: 0xff4d4d });
  }
};
