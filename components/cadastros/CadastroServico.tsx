"use client";
import type { Servico } from "@/lib/tipos";
import { useState, type FormEvent } from "react";
import { config } from "@/config/app";
import { useAgenda } from "@/context/AgendaProvider";
import {
  Botao,
  Campo,
  Formulario,
  Input,
  Mensagem,
  AcoesFormulario,
} from "@/styles/primitives/ui";
import { notificar } from "@/lib/notificacoes";
const rotulo = config.rotulos.servico;
export default function CadastroServico({
  inicial,
  salvo,
  voltar,
}: {
  inicial?: Servico;
  salvo: (s: Servico) => void;
  voltar: () => void;
}) {
  const { adicionarServico, editarServico } = useAgenda();
  const [nome, setNome] = useState(inicial?.nome ?? "");
  const [preco, setPreco] = useState(
    inicial?.preco.toString().replace(".", ",") ?? "",
  );
  const [duracao, setDuracao] = useState(
    String(inicial?.duracaoMinutos ?? config.duracaoPadraoMinutos),
  );
  const [erro, setErro] = useState<string | null>(null);
  const [campoErro, setCampoErro] = useState<
    "nome" | "preco" | "duracao" | null
  >(null);
  const salvar = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const valor = Number(preco.replace(",", "."));

    if (nome.trim() === "") {
      setErro("Informe o nome.");
      setCampoErro("nome");
      notificar.erro("Informe o nome do serviço.");
      return;
    }
    if (!Number.isFinite(valor) || valor <= 0) {
      setErro("Informe um preço maior que zero.");
      setCampoErro("preco");
      notificar.erro("Informe um preço maior que zero.");
      return;
    }
    const minutos = Number(duracao);
    if (!Number.isInteger(minutos) || minutos < 5 || minutos > 480) {
      setErro("Informe uma duração entre 5 e 480 minutos.");
      setCampoErro("duracao");
      notificar.erro("Informe uma duração entre 5 e 480 minutos.");
      return;
    }

    const dados = {
      nome: nome.trim(),
      preco: valor,
      duracaoMinutos: minutos,
    };
    salvo(inicial ? editarServico(inicial.id, dados) : adicionarServico(dados));
  };
  return (
    <Formulario $topo onSubmit={salvar} noValidate>
      <Campo>
        Nome
        <Input
          $erro={campoErro === "nome"}
          aria-invalid={campoErro === "nome"}
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            if (campoErro === "nome") setCampoErro(null);
          }}
          placeholder={`Ex.: ${rotulo.exemplo}`}
        />
        {campoErro === "nome" && (
          <Mensagem $tipo="erro" role="alert">
            {erro}
          </Mensagem>
        )}
      </Campo>
      <Campo>
        Preço (R$)
        <Input
          $erro={campoErro === "preco"}
          aria-invalid={campoErro === "preco"}
          value={preco}
          onChange={(e) => {
            setPreco(e.target.value);
            if (campoErro === "preco") setCampoErro(null);
          }}
          inputMode="decimal"
          placeholder="35,00"
        />
        {campoErro === "preco" && (
          <Mensagem $tipo="erro" role="alert">
            {erro}
          </Mensagem>
        )}
      </Campo>
      <Campo>
        Duração (min)
        <Input
          $erro={campoErro === "duracao"}
          aria-invalid={campoErro === "duracao"}
          type="number"
          min="5"
          max="480"
          step="5"
          value={duracao}
          onChange={(e) => {
            setDuracao(e.target.value);
            if (campoErro === "duracao") setCampoErro(null);
          }}
          inputMode="numeric"
        />
        {campoErro === "duracao" && (
          <Mensagem $tipo="erro" role="alert">
            {erro}
          </Mensagem>
        )}
      </Campo>
      <AcoesFormulario>
        <Botao type="submit">
          {inicial ? "Salvar alterações" : "Salvar serviço"}
        </Botao>
        <Botao type="button" $variante="neutro" onClick={voltar}>
          Voltar
        </Botao>
      </AcoesFormulario>
    </Formulario>
  );
}
