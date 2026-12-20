"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useAgenda } from "@/context/AgendaProvider";
import ConfirmacaoModal from "@/components/ConfirmacaoModal";
import { ordenarPorNome } from "@/lib/ordenacao";
import { Acoes, Botao, Descricao, Input, ItemLista, Lista, Pagina, Suave, Titulo, Vazio } from "@/styles/ui";
import { ANIMACAO_ITEM, ANIMACAO_VAZIO } from "@/styles/movimento";
import { AcaoNovoCliente, CabecalhoClientes, LinkCliente, BuscaClientes } from "@/components/clientes/Clientes.styles";
import { notificar } from "@/lib/notificacoes";

interface AcaoConfirmada { titulo: string; descricao?: string; confirmarTexto: string; executar: () => void }

export default function ClientesPage() {
  const { hidratado, clientes, removerCliente } = useAgenda();
  const [busca, setBusca] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [confirmacao, setConfirmacao] = useState<AcaoConfirmada | null>(null);
  const clientesOrdenados = useMemo(() => ordenarPorNome(clientes).filter(cliente =>
    cliente.nome.toLocaleLowerCase("pt-BR").includes(busca.trim().toLocaleLowerCase("pt-BR"))), [clientes, busca]);

  const remover = (id: string): void => {
    const cliente = clientes.find(c => c.id === id);
    setConfirmacao({ titulo: "Remover cliente?", descricao: `O cadastro de ${cliente?.nome ?? "esta cliente"} será removido.`, confirmarTexto: "Sim, remover", executar: () => {
      const resultado = removerCliente(id);
      setErro(resultado.ok ? null : resultado.erro);
      if (!resultado.ok) notificar.erro(resultado.erro);
    } });
  };

  return <Pagina>
    <CabecalhoClientes>
      <div><Titulo>Clientes</Titulo><Descricao>Encontre um contato ou abra o perfil para consultar os atendimentos.</Descricao></div>
      <AcaoNovoCliente href="/clientes/novo">Novo cliente</AcaoNovoCliente>
    </CabecalhoClientes>
    <BuscaClientes>
      <label htmlFor="buscar-cliente">Buscar cliente</label>
      <Input id="buscar-cliente" type="search" value={busca} onChange={event => setBusca(event.target.value)} placeholder="Nome da cliente" />
    </BuscaClientes>
    {erro && <p role="alert">{erro}</p>}
    {hidratado && clientesOrdenados.length > 0 && <Lista>
      <AnimatePresence initial={false} mode="popLayout">
        {clientesOrdenados.map(cliente => <ItemLista {...ANIMACAO_ITEM} key={cliente.id}>
          <LinkCliente href={`/clientes/detalhe?id=${encodeURIComponent(cliente.id)}`}>
            <strong>{cliente.nome}</strong>
            {cliente.telefone && <Suave>{cliente.telefone}</Suave>}
          </LinkCliente>
          <Acoes><Botao type="button" $variante="perigo" onClick={() => remover(cliente.id)}>Remover</Botao></Acoes>
        </ItemLista>)}
      </AnimatePresence>
    </Lista>}
    {hidratado && clientesOrdenados.length === 0 && <Vazio {...ANIMACAO_VAZIO}>
      <strong>{busca.trim() ? "Nenhuma cliente encontrada." : "Ainda não há clientes cadastradas."}</strong>
      {!busca.trim() && <Link href="/clientes/novo">Cadastrar cliente</Link>}
    </Vazio>}
    {confirmacao && <ConfirmacaoModal {...confirmacao} onConfirmar={() => { const executar = confirmacao.executar; setConfirmacao(null); executar(); }} onVoltar={() => setConfirmacao(null)} />}
  </Pagina>;
}
