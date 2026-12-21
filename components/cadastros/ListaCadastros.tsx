"use client";
import { useState, useEffect, type ReactNode } from "react";
import { useCadastros } from "@/components/listas/hooks";
import {
  Barra,
  Busca,
  Contagem,
  Menu,
  Paginacao,
} from "@/components/listas/Controles";
import {
  BuscaCadastro,
  Grupo,
  Lista,
  Registro,
} from "@/styles/components/listas";
import { Botao, Vazio } from "@/styles/primitives/ui";
import { agrupar } from "@/lib/listas";
import { normalizarTexto } from "@/lib/busca";
import { notificar } from "@/lib/notificacoes";
import type { Resultado } from "@/lib/tipos";
import { useAgenda } from "@/context/AgendaProvider";
import ConfirmacaoModal, {
  Modal,
} from "@/components/feedback/ConfirmacaoModal";

export default function ListaCadastros<T extends { nome: string; id: string }>({
  lista,
  cliente = false,
  editar,
  remover,
  render,
  novo,
  detalhe,
  ver,
}: {
  lista: T[];
  cliente?: boolean;
  editar: (item: T, fechar: () => void) => ReactNode;
  remover: (id: string) => Resultado;
  render: (item: T) => ReactNode;
  novo: ReactNode;
  detalhe: (item: T) => string;
  ver?: (item: T) => void;
}) {
  const { busca, pagina } = useCadastros(lista);
  const [alvo, selecionar] = useState<T | null>(null);
  const [edicao, editarItem] = useState<T | null>(null);
  const fechar = () => editarItem(null);
  const { agendamentos } = useAgenda();
  const vinculos =
    cliente && alvo
      ? agendamentos.filter((a) => a.clienteId === alvo.id).length
      : 0;
  const grupos = agrupar(pagina.itens, (i) =>
    cliente ? normalizarTexto(i.nome).charAt(0).toUpperCase() : "",
  );
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [busca.termo]);
  return (
    <>
      <Barra>
        <BuscaCadastro>
          <Busca
            busca={busca}
            rotulo={cliente ? "Nome ou telefone" : "Buscar serviço"}
          />
          <Contagem
            pagina={pagina}
            base={lista.length}
            nome={cliente ? "clientes" : "serviços"}
          />
        </BuscaCadastro>
      </Barra>
      {grupos.map(([letra, itens]) => (
        <section key={letra}>
          {letra && <Grupo>{letra}</Grupo>}
          <Lista>
            {itens.map((item) => (
              <Registro key={item.id}>
                {render(item)}
                <Menu
                  titulo={item.nome}
                  detalhe={detalhe(item)}
                  acoes={[
                    { texto: "Editar", acao: () => editarItem(item) },
                    ...(ver
                      ? [{ texto: "Ver histórico", acao: () => ver(item) }]
                      : []),
                    {
                      texto: "Remover",
                      perigo: true,
                      acao: () => selecionar(item),
                    },
                  ]}
                />
              </Registro>
            ))}
          </Lista>
        </section>
      ))}
      <Paginacao pagina={pagina} />
      {!pagina.total && (
        <Vazio>
          {lista.length ? (
            <>
              <strong>Nenhum resultado para essa busca.</strong>
              <Botao onClick={() => busca.alterar("")}>Limpar busca</Botao>
            </>
          ) : (
            <>
              <strong>
                {cliente
                  ? "Nenhuma cliente cadastrada."
                  : "Nenhum serviço cadastrado."}
              </strong>
              {novo}
            </>
          )}
        </Vazio>
      )}
      {edicao && (
        <Modal
          titulo={cliente ? "Editar cliente" : "Editar serviço"}
          fechar={fechar}
        >
          {editar(edicao, fechar)}
        </Modal>
      )}
      {alvo &&
        (vinculos ? (
          <Modal
            titulo="Não é possível remover a cliente"
            fechar={() => selecionar(null)}
          >
            <p>
              {alvo.nome} tem {vinculos}{" "}
              {vinculos === 1
                ? "agendamento vinculado"
                : "agendamentos vinculados"}
              . O cadastro precisa ser mantido para preservar o histórico da
              agenda.
            </p>
            <Botao onClick={() => selecionar(null)}>Voltar</Botao>
          </Modal>
        ) : (
          <ConfirmacaoModal
            titulo={cliente ? "Remover cliente?" : "Remover serviço?"}
            descricao={"O cadastro de “" + alvo.nome + "” será removido."}
            confirmarTexto="Sim, remover"
            onVoltar={() => selecionar(null)}
            onConfirmar={() => {
              const r = remover(alvo.id);
              selecionar(null);
              if (!r.ok) notificar.erro(r.erro);
            }}
          />
        ))}
    </>
  );
}
