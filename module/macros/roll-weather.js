const seasons = ["Verão", "Outono", "Inverno", "Primavera"];
const options = seasons.map((s) => `<option value="${s}">${s}</option>`).join("");
const root = await foundry.applications.api.DialogV2.wait({
  window: { title: "Escolha a Estação" },
  content: `<h2>Estação</h2><select name="stat" id="stat">${options}</select>`,
  buttons: [
    { action: "ok", label: "Rolar", icon: "fa-solid fa-check", default: true, callback: (_e, _b, d) => d.element },
    { action: "cancel", label: "Cancelar", icon: "fa-solid fa-xmark" }
  ],
  rejectClose: false
});
if (!(root instanceof HTMLElement)) return;
const season = root.querySelector("#stat")?.value;
const pack = game.packs.get("mausritter.tables");
const tables = pack ? await pack.getDocuments() : [];
const table = tables.find((t) => t.name === `Clima ${season}`);
if (!table) return ui.notifications.warn(`Tabela Clima ${season} não encontrada.`);
const { roll, results } = await table.roll();
await table.toMessage(results, {
  roll,
  messageData: {
    whisper: foundry.documents.ChatMessage.getWhisperRecipients("GM")
  }
});
