"use client";

import { useRef, useState, type ChangeEvent } from "react";
import ConfirmacaoModal from "@/components/ConfirmacaoModal";
import { useAgenda } from "@/context/AgendaProvider";
import { ehListaAgendamentos, ehListaClientes, ehListaServicos } from "@/lib/guards";
import { formatarMoeda } from "@/lib/format";
import { notificar } from "@/lib/notificacoes";
import { Botao, Descricao, Destaque, Info, ItemLista, Lista, Mensagem, Pagina, Painel, Suave, Titulo, TituloPainel } from "@/styles/ui";

export default function DadosPage() {
  const { hidratado, clientes, servicos, agendamentos, restaurarDados, erroPersistencia } = useAgenda();
  const [mensagem, setMensagem] = useState("");
  const [backupPendente, setBackupPendente] = useState<{ clientes: import("@/lib/tipos").Cliente[]; servicos: import("@/lib/tipos").Servico[]; agendamentos: import("@/lib/tipos").Agendamento[] } | null>(null);
  const arquivo = useRef<HTMLInputElement>(null);
  const hoje = new Date();
  const mesAtual = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}`;
  const concluidosMes = agendamentos.filter(a => a.status === "concluido" && a.dataHora.slice(0, 7) === mesAtual);
  const pendentesFuturos = agendamentos.filter(a => a.status === "pendente" && new Date(a.dataHora).getTime() >= Date.now());
  const recebidoMes = concluidosMes.reduce((total, a) => total + (servicos.find(s => s.id === a.servicoId)?.preco ?? 0), 0);
  const pendenteValor = pendentesFuturos.reduce((total, a) => total + (servicos.find(s => s.id === a.servicoId)?.preco ?? 0), 0);

  const exportar = () => {
    const conteudo = JSON.stringify({ versao: 1, exportadoEm: new Date().toISOString(), clientes, servicos, agendamentos }, null, 2);
    const url = URL.createObjectURL(new Blob([conteudo], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `backup-agenda-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMensagem("Backup exportado. Guarde o arquivo em um local seguro ou transfira para outro aparelho.");
  };

  const importar = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data: unknown = JSON.parse(await file.text());
      if (!data || typeof data !== "object" || !("clientes" in data) || !("servicos" in data) || !("agendamentos" in data)) throw new Error();
      const d = data as Record<string, unknown>;
      if (!ehListaClientes(d.clientes) || !ehListaServicos(d.servicos) || !ehListaAgendamentos(d.agendamentos)) throw new Error();
      setBackupPendente({ clientes: d.clientes, servicos: d.servicos, agendamentos: d.agendamentos });
    } catch {
      setMensagem("Arquivo inválido. Selecione um backup JSON exportado pelo aplicativo.");
      notificar.erro("Arquivo inválido. Selecione um backup JSON do aplicativo.");
    } finally {
      event.target.value = "";
    }
  };

  return <Pagina>
    <Titulo>Dados e relatórios</Titulo>
    <Descricao>Resumo operacional e cópias de segurança da agenda.</Descricao>
    {erroPersistencia && <Mensagem $tipo="erro" role="alert">{erroPersistencia} Os dados podem estar somente na memória enquanto esse aviso aparece.</Mensagem>}
    <Painel>
      <TituloPainel>Resumo deste mês</TituloPainel>
      <Lista>
        <ItemLista><Info><Destaque>Atendimentos concluídos</Destaque><Suave>{concluidosMes.length} neste mês</Suave></Info><Destaque>{formatarMoeda(recebidoMes)}</Destaque></ItemLista>
        <ItemLista><Info><Destaque>Agendamentos futuros</Destaque><Suave>{pendentesFuturos.length} pendentes</Suave></Info><Destaque>{formatarMoeda(pendenteValor)}</Destaque></ItemLista>
        <ItemLista><Info><Destaque>Cancelamentos</Destaque><Suave>{agendamentos.filter(a => a.status === "cancelado" && a.dataHora.slice(0, 7) === mesAtual).length} neste mês</Suave></Info></ItemLista>
      </Lista>
    </Painel>
    <Painel>
      <TituloPainel>Backup e transferência</TituloPainel>
      <Descricao>Os dados ficam neste aparelho. Exporte um arquivo para guardar uma cópia ou restaurá-la em outro dispositivo.</Descricao>
      <Botao type="button" onClick={exportar} disabled={!hidratado}>Exportar backup</Botao>{" "}
      <Botao type="button" $variante="neutro" onClick={() => arquivo.current?.click()} disabled={!hidratado}>Restaurar backup</Botao>
      <input ref={arquivo} type="file" accept="application/json,.json" hidden onChange={importar} />
      {mensagem && <Mensagem $tipo="info" role="status">{mensagem}</Mensagem>}
    </Painel>
    {backupPendente && <ConfirmacaoModal
      titulo="Substituir os dados atuais?"
      descricao={`O backup contém ${backupPendente.clientes.length} clientes, ${backupPendente.servicos.length} serviços e ${backupPendente.agendamentos.length} agendamentos.`}
      confirmarTexto="Sim, restaurar"
      onConfirmar={() => { restaurarDados(backupPendente); setBackupPendente(null); setMensagem("Dados restaurados com sucesso."); notificar.dadosImportados(); }}
      onVoltar={() => setBackupPendente(null)}
    />}
  </Pagina>;
}
