"use client";
import { useState, useEffect, useMemo } from "react";
import CadastroCliente from "@/components/cadastros/CadastroCliente";
import { Modal } from "@/components/feedback/ConfirmacaoModal";
import Link from "next/link";
import { useAgenda } from "@/context/AgendaProvider";
import { resumoClientes, agrupar } from "@/lib/listas";
import {
  formatarDataBR,
  formatarDataHora,
  formatarHora,
  formatarMoeda,
  horaFinalEstimada,
} from "@/lib/format";
import { duracaoEfetivaMinutos } from "@/lib/conflitos";
import { usePagina } from "@/components/listas/hooks";
import { Contagem, Paginacao } from "@/components/listas/Controles";
import {
  Botao,
  Pagina,
  Titulo,
  Descricao,
  Vazio,
  Selo,
  Etiqueta,
} from "@/styles/primitives/ui";
import {
  Indicadores,
  Grupo,
  Lista,
  Registro,
  Detalhe,
  Preco,
  Linha,
} from "@/styles/components/listas";

export default function DetalheClientePage() {
  const { hidratado, clientePorId, agendamentos, servicoPorId } = useAgenda();
  const [editando, editar] = useState(false);
  const fechar = () => editar(false);
  const [id, definir] = useState<string | null>(null);
  useEffect(
    () => definir(new URLSearchParams(window.location.search).get("id") ?? ""),
    [],
  );
  const lista = useMemo(
    () =>
      agendamentos
        .filter((a) => a.clienteId === id)
        .sort((a, b) => b.dataHora.localeCompare(a.dataHora)),
    [agendamentos, id],
  );
  const pagina = usePagina(lista, id ?? "");
  if (!hidratado || id === null) return null;
  const c = clientePorId.get(id);
  const r = resumoClientes(lista, servicoPorId).get(id);
  return (
    <Pagina>
      <Link href="/clientes">← Clientes</Link>
      <Titulo>{c?.nome ?? "Cliente não encontrada"}</Titulo>
      {c && (
        <>
          <Linha>
            <Descricao>{c.telefone}</Descricao>
            <Botao $pequeno $variante="neutro" onClick={() => editar(true)}>
              Editar cliente
            </Botao>
          </Linha>
          {editando && (
            <Modal titulo="Editar cliente" fechar={fechar}>
              <CadastroCliente inicial={c} salvo={fechar} voltar={fechar} />
            </Modal>
          )}
          <Indicadores>
            <div>
              Visitas<strong>{r?.visitas ?? 0}</strong>
            </div>
            <div>
              Total gasto<strong>{formatarMoeda(r?.gasto ?? 0)}</strong>
            </div>
            <div>
              Próximo horário
              <strong>
                {r?.proxima ? formatarDataHora(r.proxima) : "Sem agendamento"}
              </strong>
            </div>
          </Indicadores>
          <Linha>
            <h2>Histórico</h2>
            <Contagem pagina={pagina} base={lista.length} nome="agendamentos" />
          </Linha>
          {!lista.length && (
            <Vazio>
              Nenhum horário cadastrado.
              <Link
                href={"/novo-agendamento?cliente=" + encodeURIComponent(id)}
              >
                Agendar para esta cliente
              </Link>
            </Vazio>
          )}
          {agrupar(pagina.itens, (a) => a.dataHora.slice(0, 7)).map(
            ([mes, itens]) => (
              <section key={mes}>
                <Grupo>
                  {new Date(mes + "-01T12:00").toLocaleDateString("pt-BR", {
                    month: "long",
                    year: "numeric",
                  })}
                </Grupo>
                <Lista>
                  {itens.map((a) => {
                    const s = servicoPorId.get(a.servicoId);
                    return (
                      <Registro key={a.id}>
                        <Detalhe>
                          <strong title={s?.nome}>
                            {s?.nome ?? "Serviço removido"}
                          </strong>
                          <small>
                            {formatarDataBR(a.dataHora)} ·{" "}
                            {formatarHora(a.dataHora)}–
                            {horaFinalEstimada(
                              a.dataHora,
                              duracaoEfetivaMinutos(s ?? {}),
                            )}
                          </small>
                          <Linha>
                            <Selo status={a.status} />
                            {a.recorrente && (
                              <Etiqueta>↻ {a.frequencia ?? "Fixo"}</Etiqueta>
                            )}
                          </Linha>
                        </Detalhe>
                        <Preco>{s ? formatarMoeda(s.preco) : "—"}</Preco>
                      </Registro>
                    );
                  })}
                </Lista>
              </section>
            ),
          )}
          <Paginacao pagina={pagina} />
        </>
      )}
    </Pagina>
  );
}
