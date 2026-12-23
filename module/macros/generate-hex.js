async function tableByName(name) {
  const pack = game.packs.get("mausritter.tables");
  const tables = pack ? await pack.getDocuments() : [];
  const table = tables.find((t) => t.name === name);
  if (!table) ui.notifications.warn(`Tabela ${name} não encontrada.`);
  return table;
}

async function drawTable(name) {
  const table = await tableByName(name);
  if (!table) return { text: "", roll: null };
  const rolled = await table.roll();
  const row = rolled.results[0];
  return {
    text: row?.name || row?.description || "",
    roll: rolled.roll || null,
    img: table.img || ""
  };
}

const types = ["Aleatório", "Campo", "Floresta", "Rio", "Cidade Humana"];
const options = types.map((s) => `<option value="${s}">${s}</option>`).join("");
const root = await foundry.applications.api.DialogV2.wait({
  window: { title: "Escolha o Tipo" },
  content: `<h2>Escolha ou Role o Tipo de Hex</h2><select name="stat" id="stat">${options}</select>`,
  buttons: [
    { action: "ok", label: "Rolar", icon: "fa-solid fa-check", default: true, callback: (_e, _b, d) => d.element },
    { action: "cancel", label: "Cancelar", icon: "fa-solid fa-xmark" }
  ],
  rejectClose: false
});
if (!(root instanceof HTMLElement)) return;
let hexType = root.querySelector("#stat")?.value;
const randomHex = ["Campo", "Floresta", "Rio", "Cidade Humana"];
if (hexType === "Aleatório") hexType = randomHex[Math.floor(Math.random() * randomHex.length)];
const landmark = await drawTable(`Hex - ${hexType}`);
const details = await drawTable("Hex - Detalhes do Marco");
const rolls = [landmark.roll, details.roll].filter(Boolean);
await game.mausritter.postTableCard({
  title: `Hex - ${hexType}`,
  img: landmark.img,
  result: landmark.text,
  total: landmark.roll?.total,
  formula: landmark.roll?.formula,
  details: details.text ? `<p>${details.text}</p>` : ""
}, {
  rolls,
  whisper: foundry.documents.ChatMessage.getWhisperRecipients("GM")
});
