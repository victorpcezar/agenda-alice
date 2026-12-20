"use client";

import { AnimatePresence } from "framer-motion";
import { useState, type FormEvent } from "react";
import { config } from "@/config/app";
import { useAgenda } from "@/context/AgendaProvider";
import { formatarDuracao, formatarMoeda } from "@/lib/format";
import {
  Acoes, Botao, Campo, Descricao, Destaque, Formulario, Info, Input, ItemLista,
  Lista, Mensagem, Pagina, Painel, Suave, Titulo, TituloPainel, Vazio,
} from "@/styles/ui";
import { ANIMACAO_ITEM, ANIMACAO_VAZIO } from "@/styles/movimento";
import ConfirmacaoModal from "@/components/ConfirmacaoModal";
import { notificar } from "@/lib/notificacoes";

interface AcaoConfirmada { titulo: string; descricao?: string; confirmarTexto: string; executar: () => void }

const rotulo = config.rotulos.servico;

export default function ServicosPage() {
  const { hidratado, servicos, adicionarServico, removerServico } = useAgenda();
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [duracao, setDuracao] = useState("60");
  const [erro, setErro] = useState<string | null>(null);
  const [campoErro, setCampoErro] = useState<"nome" | "preco" | "duracao" | null>(null);
  const [confirmacao, setConfirmacao] = useState<AcaoConfirmada | null>(null);

  const salvar = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const valor = Number(preco.replace(",", "."));

    if (nome.trim() === "") { setErro("Informe o nome."); setCampoErro("nome"); notificar.erro("Informe o nome do serviço."); return; }
    if (!Number.isFinite(valor) || valor <= 0) { setErro("Informe um preço maior que zero."); setCampoErro("preco"); notificar.erro("Informe um preço maior que zero."); return; }
    const minutos = Number(duracao);
    if (!Number.isInteger(minutos) || minutos < 5 || minutos > 480) { setErro("Informe uma duração entre 5 e 480 minutos."); setCampoErro("duracao"); notificar.erro("Informe uma duração entre 5 e 480 minutos."); return; }

    adicionarServico({ nome: nome.trim(), preco: valor, duracaoMinutos: minutos });
    setNome("");
    setPreco("");
    setErro(null);
    setCampoErro(null);
  };

  const remover = (id: string): void => {
    const servico = servicos.find(s => s.id === id);
    setConfirmacao({ titulo: "Remover serviço?", descricao: `O serviço “${servico?.nome ?? "este serviço"}” será removido.`, confirmarTexto: "Sim, remover", executar: () => {
      const resultado = removerServico(id);
      setErro(resultado.ok ? null : resultado.erro);
      if (!resultado.ok) notificar.erro(resultado.erro);
    } });
  };

  return (
    <Pagina>
      <Titulo>{rotulo.plural}</Titulo>
      <Descricao>O preço define o valor cobrado em cada atendimento.</Descricao>

      <Painel>
        <TituloPainel>Adicionar {rotulo.singular.toLowerCase()}</TituloPainel>
        <Formulario onSubmit={salvar} noValidate>
          <Campo>
            Nome
            <Input $erro={campoErro === "nome"} aria-invalid={campoErro === "nome"} value={nome} onChange={(e) => { setNome(e.target.value); if (campoErro === "nome") setCampoErro(null); }} placeholder={`Ex.: ${rotulo.exemplo}`} />
          </Campo>
          <Campo>
            Preço (R$)
            <Input $erro={campoErro === "preco"} aria-invalid={campoErro === "preco"} value={preco} onChange={(e) => { setPreco(e.target.value); if (campoErro === "preco") setCampoErro(null); }} inputMode="decimal" placeholder="35,00" />
          </Campo>
          <Campo>
            Duração (min)
            <Input $erro={campoErro === "duracao"} aria-invalid={campoErro === "duracao"} type="number" min="5" max="480" step="5" value={duracao} onChange={(e) => { setDuracao(e.target.value); if (campoErro === "duracao") setCampoErro(null); }} inputMode="numeric" />
          </Campo>
          <Botao type="submit">Adicionar</Botao>
        </Formulario>
        {erro && <Mensagem $tipo="erro" role="alert">{erro}</Mensagem>}
      </Painel>

      {hidratado && (
        <Lista>
          <AnimatePresence initial={false} mode="popLayout">
          {servicos.map((s) => (
            <ItemLista {...ANIMACAO_ITEM} key={s.id}>
              <Info>
                <Destaque>{s.nome}</Destaque>
                {formatarDuracao(s.duracaoMinutos) && <Suave>{formatarDuracao(s.duracaoMinutos)}</Suave>}
              </Info>
              <Acoes>
                <Destaque>{formatarMoeda(s.preco)}</Destaque>
                <Botao $variante="perigo" $pequeno onClick={() => remover(s.id)}>Remover</Botao>
              </Acoes>
            </ItemLista>
          ))}
          </AnimatePresence>
        </Lista>
      )}

      <AnimatePresence>
        {hidratado && servicos.length === 0 && (
          <Vazio key="vazio" {...ANIMACAO_VAZIO}>Lista vazia. Use o formulário acima para começar.</Vazio>
        )}
      </AnimatePresence>
      {confirmacao && <ConfirmacaoModal {...confirmacao} onConfirmar={() => { const executar = confirmacao.executar; setConfirmacao(null); executar(); }} onVoltar={() => setConfirmacao(null)} />}
    </Pagina>
  );
}
