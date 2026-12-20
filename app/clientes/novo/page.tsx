"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { config } from "@/config/app";
import { useAgenda } from "@/context/AgendaProvider";
import { notificar } from "@/lib/notificacoes";
import { contarDigitos, formatarTelefone } from "@/lib/format";
import { AcoesFormulario, Botao, Campo, Descricao, Formulario, Input, Mensagem, Pagina, Painel, Titulo, TituloPainel } from "@/styles/ui";

export default function NovoClientePage() {
  const router = useRouter();
  const { adicionarCliente } = useAgenda();
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [campoErro, setCampoErro] = useState<"nome" | "telefone" | null>(null);
  const rotulo = config.rotulos.cliente;

  const salvar = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!nome.trim()) { setErro("Informe o nome."); setCampoErro("nome"); notificar.erro("Informe o nome da cliente."); return; }
    if (telefone.trim() && contarDigitos(telefone) < 10) { setErro("Informe o telefone com DDD ou deixe o campo em branco."); setCampoErro("telefone"); notificar.erro("Corrija o telefone ou deixe o campo em branco."); return; }
    adicionarCliente({ nome: nome.trim(), telefone: telefone.trim() || undefined });
    router.push("/clientes");
  };

  return <Pagina>
    <Titulo>Novo cliente</Titulo>
    <Descricao>Cadastre um contato para usar nos agendamentos.</Descricao>
    <Painel>
      <TituloPainel>Dados da cliente</TituloPainel>
      <Formulario onSubmit={salvar} noValidate>
        <Campo>Nome<Input $erro={campoErro === "nome"} aria-invalid={campoErro === "nome"} autoComplete="name" value={nome} onChange={event => { setNome(event.target.value); if (campoErro === "nome") setCampoErro(null); }} placeholder={`Ex.: ${rotulo.exemplo}`} />{campoErro === "nome" && erro && <Mensagem $tipo="erro" role="alert">{erro}</Mensagem>}</Campo>
        <Campo>Telefone (opcional)<Input $erro={campoErro === "telefone"} aria-invalid={campoErro === "telefone"} value={telefone} onChange={event => { setTelefone(formatarTelefone(event.target.value)); if (campoErro === "telefone") setCampoErro(null); }} inputMode="tel" placeholder="(21) 99999-9999" />{campoErro === "telefone" && erro && <Mensagem $tipo="erro" role="alert">{erro}</Mensagem>}</Campo>
        <AcoesFormulario>
          <Botao type="submit">Salvar cliente</Botao>
          <Link href="/clientes">Voltar para clientes</Link>
        </AcoesFormulario>
      </Formulario>
    </Painel>
  </Pagina>;
}
