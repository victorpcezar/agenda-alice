"use client";
import { useRouter } from "next/navigation";
import CadastroCliente from "@/components/cadastros/CadastroCliente";
import { Pagina, Titulo, Painel } from "@/styles/primitives/ui";
export default function NovaClientePage() {
  const router = useRouter();
  const voltar = () => router.push("/clientes");
  return (
    <Pagina>
      <Titulo>Nova cliente</Titulo>
      <Painel>
        <CadastroCliente salvo={voltar} voltar={voltar} />
      </Painel>
    </Pagina>
  );
}
