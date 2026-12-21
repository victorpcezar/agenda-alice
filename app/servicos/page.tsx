"use client";
import { useState } from "react";
import { useAgenda } from "@/context/AgendaProvider";
import { formatarMoeda } from "@/lib/format";
import { duracaoEfetivaMinutos } from "@/lib/conflitos";
import { Botao, Pagina, Titulo, Painel } from "@/styles/primitives/ui";
import { Detalhe, Preco, TituloLista } from "@/styles/components/listas";
import ListaCadastros from "@/components/cadastros/ListaCadastros";
import CadastroServico from "@/components/cadastros/CadastroServico";

export default function ServicosPage() {
  const { hidratado, servicos, removerServico } = useAgenda();
  const [aberto, abrir] = useState(false);
  const fechar = () => abrir(false);
  const novo = !aberto && (
    <Botao $pequeno onClick={() => abrir(true)}>
      + Novo serviço
    </Botao>
  );
  return (
    <Pagina>
      <TituloLista>
        <Titulo>Serviços</Titulo>
        {novo}
      </TituloLista>
      {aberto && (
        <Painel>
          <CadastroServico salvo={fechar} voltar={fechar} />
        </Painel>
      )}
      {hidratado && (
        <ListaCadastros
          lista={servicos}
          novo={novo}
          editar={(s, fechar) => (
            <CadastroServico inicial={s} salvo={fechar} voltar={fechar} />
          )}
          remover={removerServico}
          detalhe={(s) =>
            formatarMoeda(s.preco) + " · " + duracaoEfetivaMinutos(s) + " min"
          }
          render={(s) => (
            <>
              <Detalhe>
                <strong>{s.nome}</strong>
                <small>
                  {duracaoEfetivaMinutos(s)} min
                  {!s.duracaoMinutos && " (padrão)"}
                </small>
              </Detalhe>
              <Preco>{formatarMoeda(s.preco)}</Preco>
            </>
          )}
        />
      )}
    </Pagina>
  );
}
