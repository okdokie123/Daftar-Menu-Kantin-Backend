export const KATEGORI_VALID = ['Makanan berat', 'Camilan', 'Minuman'] as const;
export type Kategori = (typeof KATEGORI_VALID)[number];

const KATEGORI_DEFAULT: Kategori = 'Makanan berat';
const HARGA_MAKS = 1_000_000;

export interface MenuDraft {
  nama: string;
  harga: number | null;
  kategori: Kategori;
  deskripsi: string;
}

export interface HasilNormalisasi {
  draft: MenuDraft;
  perluDicek: (keyof MenuDraft)[];
}

// membersihkan teks: buang karakter kontrol dan tanda < >, rapikan spasi, batasi panjang
function bersihkanTeks(nilai: unknown, maks: number): string {
  if (typeof nilai !== 'string') return '';
  return nilai
    .replace(/[\u0000-\u001f\u007f<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maks);
}

// harga harus bilangan bulat positif; kalau tidak, null (pengguna isi sendiri)
function normalisasiHarga(nilai: unknown): number | null {
  let angka: number | null = null;

  if (typeof nilai === 'number') {
    angka = nilai;
  } else if (typeof nilai === 'string') {
    const bersih = nilai.replace(/rp|\s|\./gi, '');
    if (/^\d+$/.test(bersih)) angka = Number(bersih);
  }

  if (angka === null || !Number.isInteger(angka)) return null;
  if (angka <= 0 || angka > HARGA_MAKS) return null;
  return angka;
}

// memvalidasi ulang SETIAP field dari model dan memberi nilai fallback
export function normalizeMenuDraft(mentah: unknown): HasilNormalisasi {
  const obj =
    typeof mentah === 'object' && mentah !== null && !Array.isArray(mentah)
      ? (mentah as Record<string, unknown>)
      : {};

  const nama = bersihkanTeks(obj.nama, 60);
  const harga = normalisasiHarga(obj.harga);
  const deskripsi = bersihkanTeks(obj.deskripsi, 100);

  const kategoriModel =
    typeof obj.kategori === 'string' ? obj.kategori.trim().toLowerCase() : '';
  const kategoriCocok = KATEGORI_VALID.find(
    (k) => k.toLowerCase() === kategoriModel,
  );

  const perluDicek: (keyof MenuDraft)[] = [];
  if (nama === '') perluDicek.push('nama');
  if (harga === null) perluDicek.push('harga');
  if (!kategoriCocok) perluDicek.push('kategori');

  return {
    draft: { nama, harga, kategori: kategoriCocok ?? KATEGORI_DEFAULT, deskripsi },
    perluDicek,
  };
}

// mengambil objek JSON dari balasan model (kadang dibungkus teks atau code fence)
export function ekstrakJson(teks: string): unknown {
  try {
    return JSON.parse(teks);
  } catch {
    const potongan = teks.match(/\{[\s\S]*\}/);
    if (!potongan) return null;
    try {
      return JSON.parse(potongan[0]);
    } catch {
      return null;
    }
  }
}