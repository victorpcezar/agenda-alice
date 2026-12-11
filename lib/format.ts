export function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarDataHora(iso: string): string {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return iso;
  return data.toLocaleString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ehHoje(iso: string): boolean {
  const data = new Date(iso);
  const hoje = new Date();
  return (
    data.getFullYear() === hoje.getFullYear() &&
    data.getMonth() === hoje.getMonth() &&
    data.getDate() === hoje.getDate()
  );
}

export function formatarTelefone(valor: string): string {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function contarDigitos(valor: string): number {
  return valor.replace(/\D/g, "").length;
}

export function mascararData(valor: string): string {
  const d = valor.replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

/** Converte "10/11/2026" + "14:30" em "2026-11-10T14:30". Retorna null se for inválido. */
export function paraDataHoraISO(data: string, hora: string): string | null {
  const dm = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(data);
  const hm = /^(\d{2}):(\d{2})$/.exec(hora);
  if (!dm || !hm) return null;

  const dia = Number(dm[1]);
  const mes = Number(dm[2]);
  const ano = Number(dm[3]);
  const h = Number(hm[1]);
  const min = Number(hm[2]);

  // Rejeita datas inexistentes, como 31/02 ou 25:99.
  const teste = new Date(ano, mes - 1, dia, h, min);
  const valido =
    teste.getFullYear() === ano &&
    teste.getMonth() === mes - 1 &&
    teste.getDate() === dia &&
    teste.getHours() === h &&
    teste.getMinutes() === min;

  return valido ? `${dm[3]}-${dm[2]}-${dm[1]}T${hm[1]}:${hm[2]}` : null;
}

export function formatarDataCurta(iso: string): string {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return iso;
  return data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

/** "2026-11-10T14:30" -> "14:30" (sem depender de fuso horário). */
export function formatarHora(iso: string): string {
  const partes = /T(\d{2}):(\d{2})/.exec(iso);
  return partes ? `${partes[1]}:${partes[2]}` : iso;
}

/** "2026-11-10T14:30" -> "10/11/2026" (sem depender de fuso horário). */
export function isoParaDataBR(iso: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : "";
}

const dois = (n: number): string => String(n).padStart(2, "0");

/** Date local -> "2026-11-10" (formato do <input type="date">). Usa os getters locais, nunca UTC. */
export function formatarDataCampo(data: Date): string {
  return `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}`;
}

/** Hoje (ou `base`) deslocado em `dias`, como "AAAA-MM-DD". Ex.: 0 = hoje, 1 = amanhã. */
export function dataRelativaCampo(dias: number, base: Date = new Date()): string {
  return formatarDataCampo(new Date(base.getFullYear(), base.getMonth(), base.getDate() + dias));
}

/**
 * Data do campo ("AAAA-MM-DD") + hora ("HH:MM") -> dataHora interna ("AAAA-MM-DDTHH:MM").
 * Só reordena texto e reaproveita a validação de `paraDataHoraISO`; não há conversão de fuso.
 */
export function montarDataHoraISO(dataCampo: string, hora: string): string | null {
  return paraDataHoraISO(isoParaDataBR(dataCampo), hora);
}

/** Horário de término estimado ("15:30") para um início ISO local e uma duração em minutos. */
export function horaFinalEstimada(dataHora: string, duracaoMinutos: number): string {
  const inicio = new Date(dataHora);
  if (Number.isNaN(inicio.getTime())) return "";
  const fim = new Date(inicio.getTime() + duracaoMinutos * 60_000);
  return `${dois(fim.getHours())}:${dois(fim.getMinutes())}`;
}
