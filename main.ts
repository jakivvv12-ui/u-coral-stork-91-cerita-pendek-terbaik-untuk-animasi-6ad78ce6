import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Di stasiun terakhir, Nara menjual tiket dari kertas roti kepada penumpang yang sudah meninggal. Setiap malam kereta tanpa masinis berhenti, dan bayangan-bayangan turun membawa koper berisi suara hujan, bau kopi, dan tawa anak. Nara menukar tiket itu dengan satu ingatan yang belum selesai. Malam ini ibunya turun tanpa koper, hanya membawa payung merah yang dulu hilang. "Aku hanya ingin melihatmu pulang," katanya. Nara merobek tiket terakhirnya, lalu naik sambil menggenggam payung itu. Kereta bergerak menembus kabut; di jendela, stasiun berubah jadi rumah kecil dengan lampu menyala. Untuk pertama kalinya, Nara tidak menjual perjalanan. Ia pulang.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), story, "utf8");
