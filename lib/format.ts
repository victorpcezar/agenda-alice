export function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarDataHora(iso: string): string {
  const data = formatarDataBR(iso);
  const hora = formatarHora(iso);
  return data && hora ? `${data} ${hora}` : iso;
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
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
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
  return formatarDataBR(iso) || iso;
}

/** Converte uma data ISO em DD/MM/AAAA sem depender da região do navegador. */
export function formatarDataBR(iso: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : "";
}

/** Máscara visual DD/MM/AAAA. */
export function mascararDataBR(valor: string): string {
  const digitos = valor.replace(/\D/g, "").slice(0, 8);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
  return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
}

/** Converte DD/MM/AAAA para AAAA-MM-DD se a data existir. */
export function dataBRParaISO(valor: string): string {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
  if (!partes) return "";
  const [, diaTexto, mesTexto, anoTexto] = partes;
  const dia = Number(diaTexto);
  const mes = Number(mesTexto);
  const ano = Number(anoTexto);
  const valida = new Date(ano, mes - 1, dia);
  return valida.getFullYear() === ano &&
    valida.getMonth() === mes - 1 &&
    valida.getDate() === dia
    ? `${anoTexto}-${mesTexto}-${diaTexto}`
    : "";
}

/** Máscara visual HH:mm, em relógio de 24 horas. */
export function mascararHoraBR(valor: string): string {
  const digitos = valor.replace(/\D/g, "").slice(0, 4);
  return digitos.length > 2
    ? `${digitos.slice(0, 2)}:${digitos.slice(2)}`
    : digitos;
}

export function horaBRValida(valor: string): boolean {
  const partes = /^(\d{2}):(\d{2})$/.exec(valor);
  return !!partes && Number(partes[1]) <= 23 && Number(partes[2]) <= 59;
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
export function dataRelativaCampo(
  dias: number,
  base: Date = new Date(),
): string {
  return formatarDataCampo(
    new Date(base.getFullYear(), base.getMonth(), base.getDate() + dias),
  );
}

/**
 * Data do campo ("AAAA-MM-DD") + hora ("HH:MM") -> dataHora interna ("AAAA-MM-DDTHH:MM").
 * Só reordena texto e reaproveita a validação de `paraDataHoraISO`; não há conversão de fuso.
 */
export function montarDataHoraISO(
  dataCampo: string,
  hora: string,
): string | null {
  return paraDataHoraISO(isoParaDataBR(dataCampo), hora);
}

/** Confirma que o valor interno representa um instante local real e no formato exato esperado. */
export function ehDataHoraISOValida(valor: string): boolean {
  const partes = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(valor);
  return partes !== null && montarDataHoraISO(partes[1], partes[2]) === valor;
}

/** Verdadeiro quando o horário já passou, incluindo minutos anteriores ao minuto atual. */
export function ehDataHoraPassada(valor: string, agora = new Date()): boolean {
  if (!ehDataHoraISOValida(valor)) return false;
  const instante = new Date(valor);
  return instante.getTime() < agora.getTime();
}

/** Mensagem de validação para a regra de negócio de novos agendamentos. */
export function validarDataHoraAgendamento(
  valor: string,
  agora = new Date(),
): string | null {
  if (!ehDataHoraISOValida(valor)) return "Informe uma data e hora válidas.";
  if (ehDataHoraPassada(valor, agora))
    return "Escolha um horário futuro. Não é possível agendar no passado.";
  return null;
}

/** "60 min", ou "" quando o serviço não tem duração (ausente, zero ou inválida). */
export function formatarDuracao(minutos: number | undefined): string {
  return typeof minutos === "number" && Number.isFinite(minutos) && minutos > 0
    ? `${minutos} min`
    : "";
}

/**
 * Horário de término estimado ("15:30") para um início ISO local e uma duração em minutos.
 * Devolve "" quando a duração não existe ou a data é inválida (não há o que estimar).
 */
export function horaFinalEstimada(
  dataHora: string,
  duracaoMinutos: number | undefined,
): string {
  if (formatarDuracao(duracaoMinutos) === "" || duracaoMinutos === undefined)
    return "";
  const inicio = new Date(dataHora);
  if (Number.isNaN(inicio.getTime())) return "";
  const fim = new Date(inicio.getTime() + duracaoMinutos * 60_000);
  return `${dois(fim.getHours())}:${dois(fim.getMinutes())}`;
}
