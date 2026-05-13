// Hand-written types from the OpenAPI spec.
// For a typed client auto-generated, see README.
type Piece = {
  id: string;
  pieceW: number;
  pieceH: number;
  qty: number;
  gainPerPiece: number;
};

type Order = {
  id: string;
  category: "normal" | "premium" | "low-cost";
  supportW: number;
  supportH: number;
  unit: string;
  deadline: string;
  pieces: Piece[];
  errorPenalty: number;
  delayPenalty: number;
  status: string;
};

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const TOKEN = process.env.TOKEN;
const POLL_MS = 3_000;

if (!TOKEN) {
  console.error("TOKEN manquant. Copie .env.example → .env et renseigne ton token.");
  process.exit(1);
}

async function fetchOrders(): Promise<Order[]> {
  const res = await fetch(`${BASE_URL}/orders`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  if (!res.ok) throw new Error(`${res.status} — ${await res.text()}`);
  return res.json() as Promise<Order[]>;
}

function renderOrder(o: Order): string {
  const secsLeft = Math.round((new Date(o.deadline).getTime() - Date.now()) / 1000);
  const totalGain = o.pieces.reduce((s, p) => s + p.qty * p.gainPerPiece, 0);
  const pieces = o.pieces.map((p) => `${p.qty}×${p.pieceW}×${p.pieceH}`).join("  ");
  return [
    `[${o.category.padEnd(8)}] ${o.id.slice(0, 8)}  support ${o.supportW}×${o.supportH} ${o.unit}`,
    `  pièces   ${pieces}`,
    `  gain     $${totalGain.toFixed(2)}  (erreur -$${o.errorPenalty}  retard -$${o.delayPenalty})`,
    `  deadline ${secsLeft > 0 ? `${secsLeft}s restantes` : "EXPIRÉE"}`,
  ].join("\n");
}

async function poll(): Promise<void> {
  try {
    const orders = await fetchOrders();
    console.clear();
    console.log(`Laser Cutting — ${new Date().toLocaleTimeString()} — ${orders.length} commande(s)\n`);
    if (orders.length === 0) {
      console.log("  Aucune commande disponible pour le moment.");
    } else {
      for (const o of orders) {
        console.log(renderOrder(o));
        console.log();
      }
    }
    console.log(`— polling toutes les ${POLL_MS / 1000}s, Ctrl+C pour stopper —`);
  } catch (err) {
    console.error("Erreur fetch :", (err as Error).message);
  }
}

await poll();
setInterval(poll, POLL_MS);
