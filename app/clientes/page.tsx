"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAgenda } from "@/context/AgendaProvider";
import { resumoClientes } from "@/lib/listas";
import { formatarDataBR, formatarMoeda } from "@/lib/format";
import { Pagina, Titulo } from "@/styles/primitives/ui";
import { Perfil } from "@/styles/components/clientes/Clientes.styles";
import { Detalhe, Novo, TituloLista } from "@/styles/components/listas";
import CadastroCliente from "@/components/cadastros/CadastroCliente";
import ListaCadastros from "@/components/cadastros/ListaCadastros";

const perfil = (id: string) => "/clientes/detalhe?id=" + encodeURIComponent(id);
export default function ClientesPage() {
  const router = useRouter();
  const { hidratado, clientes, agendamentos, servicoPorId, removerCliente } =
    useAgenda();
  const resumos = useMemo(
    () => resumoClientes(agendamentos, servicoPorId),
    [agendamentos, servicoPorId],
  );
  const novo = <Novo href="/clientes/novo">+ Nova cliente</Novo>;
  return (
    <Pagina>
      <TituloLista>
        <Titulo>Clientes</Titulo>
        {novo}
      </TituloLista>
      {hidratado && (
        <ListaCadastros
          lista={clientes}
          cliente
          novo={novo}
          editar={(c, fechar) => (
            <CadastroCliente inicial={c} salvo={fechar} voltar={fechar} />
          )}
          remover={removerCliente}
          ver={(c) => router.push(perfil(c.id))}
          detalhe={(c) =>
            [
              c.telefone,
              (resumos.get(c.id)?.visitas ?? 0) + " visitas",
              formatarMoeda(resumos.get(c.id)?.gasto ?? 0),
            ]
              .filter(Boolean)
              .join(" · ")
          }
          render={(c) => {
            const r = resumos.get(c.id);
            const nomes = c.nome.trim().split(/\s+/);
            return (
              <Perfil href={perfil(c.id)} prefetch={false}>
                <span aria-hidden>
                  {(
                    nomes[0].charAt(0) +
                    (nomes.length > 1 ? nomes[nomes.length - 1].charAt(0) : "")
                  ).toUpperCase()}
                </span>
                <Detalhe>
                  <strong>{c.nome}</strong>
                  {c.telefone && <small>{c.telefone}</small>}
                </Detalhe>
                <small>
                  {r?.ultima
                    ? "Última visita " + formatarDataBR(r.ultima)
                    : "Sem visitas"}
                </small>
              </Perfil>
            );
          }}
        />
      )}
    </Pagina>
  );
}
