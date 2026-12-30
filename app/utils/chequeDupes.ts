export type ChequeConflictLevel = "exacto" | "sospechoso";

export type ChequeConflictInput = {
  numero?: number | string | null;
  banco?: string | number | null;
  importe?: number | string | null;
  librador_nombre?: string | number | null;
  librador_cuit?: string | number | null;
  cliente_id?: string | number | null;
};

export type ChequeConflicto<T> = {
  level: ChequeConflictLevel;
  existing: T;
};

export const normalizeLibrador = (value?: string | number | null): string =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");

export const normalizeCuit = (value?: string | number | null): string =>
  String(value ?? "").replace(/\D/g, "");

type LibradorEfectivo = { tipo: "cuit" | "nombre" | "cliente"; valor: string };

const effectiveLibrador = (cheque: ChequeConflictInput): LibradorEfectivo => {
  const cuit = normalizeCuit(cheque.librador_cuit);
  if (cuit) return { tipo: "cuit", valor: cuit };
  const nombre = normalizeLibrador(cheque.librador_nombre);
  if (nombre) return { tipo: "nombre", valor: nombre };
  return { tipo: "cliente", valor: String(cheque.cliente_id ?? "") };
};

const libradoresIguales = (
  a: ChequeConflictInput,
  b: ChequeConflictInput,
): boolean => {
  const ea = effectiveLibrador(a);
  const eb = effectiveLibrador(b);
  if (ea.tipo === "cliente" || eb.tipo === "cliente") {
    return ea.tipo === eb.tipo && ea.valor === eb.valor;
  }
  if (ea.tipo === eb.tipo) return ea.valor === eb.valor;
  return false;
};

const toNumber = (value?: number | string | null): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const mismoBanco = (
  a: ChequeConflictInput,
  b: ChequeConflictInput,
): boolean => {
  const bancoA = (a.banco ?? "").toString().trim().toLowerCase();
  const bancoB = (b.banco ?? "").toString().trim().toLowerCase();
  if (!bancoA || !bancoB) return true;
  return bancoA === bancoB;
};

export function findChequeConflicto<
  N extends ChequeConflictInput,
  E extends ChequeConflictInput,
>(nuevo: N, existentes: readonly E[]): ChequeConflicto<E> | null {
  const numero = toNumber(nuevo.numero);
  if (!numero) return null;
  const importe = toNumber(nuevo.importe);

  let sospechoso: ChequeConflicto<E> | null = null;

  for (const existing of existentes) {
    if (toNumber(existing.numero) !== numero) continue;
    if (!mismoBanco(nuevo, existing)) continue;

    const importeExistente = toNumber(existing.importe);
    const hayImportes =
      importe > 0 && importeExistente > 0 && importe === importeExistente;
    const hayLibrador = libradoresIguales(nuevo, existing);

    if (hayImportes && hayLibrador) {
      return { level: "exacto", existing };
    }

    const parcial =
      importe > 0 && importeExistente > 0
        ? hayImportes !== hayLibrador
        : hayLibrador;

    if (parcial && !sospechoso) {
      sospechoso = { level: "sospechoso", existing };
    }
  }

  return sospechoso;
}
