"use client";

import type { Cliente } from "@/lib/tipos";

import { useState, type FormEvent } from "react";
import { config } from "@/config/app";
import { useAgenda } from "@/context/AgendaProvider";
import { notificar } from "@/lib/notificacoes";
import { contarDigitos, formatarTelefone } from "@/lib/format";
import {
  AcoesFormulario,
  Botao,
  Campo,
  Formulario,
  Input,
  Mensagem,
} from "@/styles/primitives/ui";

export default function CadastroCliente({
  inicial,
  salvo,
  voltar,
}: {
  inicial?: Cliente;
  salvo: (c: Cliente) => void;
  voltar: () => void;
}) {
  const { adicionarCliente, editarCliente } = useAgenda();
  const [nome, setNome] = useState(inicial?.nome ?? "");
  const [telefone, setTelefone] = useState(inicial?.telefone ?? "");
  const [erro, setErro] = useState<string | null>(null);
  const [campoErro, setCampoErro] = useState<"nome" | "telefone" | null>(null);
  const rotulo = config.rotulos.cliente;

  const salvar = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!nome.trim()) {
      setErro("Informe o nome.");
      setCampoErro("nome");
      notificar.erro("Informe o nome da cliente.");
      return;
    }
    if (telefone.trim() && contarDigitos(telefone) < 10) {
      setErro("Informe o telefone com DDD ou deixe o campo em branco.");
      setCampoErro("telefone");
      notificar.erro("Corrija o telefone ou deixe o campo em branco.");
      return;
    }
    const dados = {
      nome: nome.trim(),
      telefone: telefone.trim() || undefined,
    };
    salvo(inicial ? editarCliente(inicial.id, dados) : adicionarCliente(dados));
  };

  return (
    <Formulario $colunas={2} $topo onSubmit={salvar} noValidate>
      <Campo>
        Nome
        <Input
          $erro={campoErro === "nome"}
          aria-invalid={campoErro === "nome"}
          autoComplete="name"
          value={nome}
          onChange={(event) => {
            setNome(event.target.value);
            if (campoErro === "nome") setCampoErro(null);
          }}
          placeholder={`Ex.: ${rotulo.exemplo}`}
        />
        {campoErro === "nome" && erro && (
          <Mensagem $tipo="erro" role="alert">
            {erro}
          </Mensagem>
        )}
      </Campo>
      <Campo>
        Telefone (opcional)
        <Input
          $erro={campoErro === "telefone"}
          aria-invalid={campoErro === "telefone"}
          value={telefone}
          onChange={(event) => {
            setTelefone(formatarTelefone(event.target.value));
            if (campoErro === "telefone") setCampoErro(null);
          }}
          inputMode="tel"
          placeholder="(21) 99999-9999"
        />
        {campoErro === "telefone" && erro && (
          <Mensagem $tipo="erro" role="alert">
            {erro}
          </Mensagem>
        )}
      </Campo>
      <AcoesFormulario>
        <Botao type="submit">
          {inicial ? "Salvar alterações" : "Salvar cliente"}
        </Botao>
        <Botao type="button" $variante="neutro" onClick={voltar}>
          Voltar
        </Botao>
      </AcoesFormulario>
    </Formulario>
  );
}
