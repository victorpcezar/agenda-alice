import styled, { css, keyframes } from "styled-components";
import type { StatusAgendamento } from "@/types/agendamento";

const entrar = keyframes`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`;

const MOBILE = "@media (max-width: 767px)";
const DESKTOP = "@media (min-width: 768px)";

export const Pagina = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 24px 72px;

  ${MOBILE} {
    padding: 24px 16px 56px;
  }
`;

export const Titulo = styled.h1`
  margin: 0 0 8px;
  font-family: ${({ theme }) => theme.fontes.titulo};
  font-size: clamp(1.75rem, 4vw, 2.25rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.cores.tinta};
`;

export const Descricao = styled.p`
  margin: 0 0 28px;
  max-width: 60ch;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

/** Faixa discreta com o resumo do dia (tela Agenda). */
export const ResumoHoje = styled.p`
  display: inline-block;
  margin: 0 0 28px;
  padding: 8px 16px;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.tintaSuave};
  background: ${({ theme }) => theme.cores.superficieSuave};
  border-radius: ${({ theme }) => theme.raios.pilula};
`;

export const Painel = styled.section`
  margin-bottom: 32px;
  padding: 24px;
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: ${({ theme }) => theme.raios.lg};
  box-shadow: ${({ theme }) => theme.sombras.cartao};

  ${MOBILE} {
    padding: 20px 16px;
  }
`;

export const TituloPainel = styled.h2`
  margin: 0 0 16px;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.35;
  color: ${({ theme }) => theme.cores.tinta};
`;

export const Formulario = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  align-items: end;

  ${DESKTOP} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px 20px;
  }
`;

export const Campo = styled.label`
  display: grid;
  gap: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.cores.tinta};
`;

const controle = css`
  min-height: 44px;
  padding: 10px 14px;
  font: inherit;
  font-weight: 400;
  color: ${({ theme }) => theme.cores.tinta};
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: ${({ theme }) => theme.raios.md};
  transition:
    border-color ${({ theme }) => theme.movimento.estado},
    box-shadow ${({ theme }) => theme.movimento.estado};

  &::placeholder {
    color: ${({ theme }) => theme.cores.tintaSuave};
    opacity: 0.75;
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.cores.primaria};
    box-shadow: ${({ theme }) => theme.sombras.foco};
  }
`;

export const Input = styled.input`
  ${controle}
`;

export const Select = styled.select`
  ${controle}
  cursor: pointer;
`;

type Variante = "primario" | "perigo" | "perigoForte" | "neutro";

export const Botao = styled.button<{ $variante?: Variante; $pequeno?: boolean }>`
  min-height: ${({ $pequeno }) => ($pequeno ? "36px" : "44px")};
  padding: 0 ${({ $pequeno }) => ($pequeno ? "14px" : "22px")};
  font: inherit;
  font-size: ${({ $pequeno }) => ($pequeno ? "0.875rem" : "1rem")};
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  border-radius: ${({ $variante = "primario", theme }) =>
    $variante === "perigo" ? theme.raios.md : theme.raios.pilula};
  transition:
    background-color ${({ theme }) => theme.movimento.estado},
    border-color ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  ${({ $variante = "primario", theme }) => {
    switch ($variante) {
      case "primario":
        return css`
          background: ${theme.cores.primaria};
          color: #fff;
          &:hover:not(:disabled) { background: ${theme.cores.primariaHover}; }
        `;
      case "perigo":
        return css`
          background: transparent;
          color: ${theme.cores.perigo};
          border-color: ${theme.cores.destaque};
          &:hover:not(:disabled) { background: ${theme.cores.perigoFundo}; }
        `;
      case "perigoForte":
        return css`
          background: ${theme.cores.perigo};
          color: #fff;
          &:hover:not(:disabled) { background: ${theme.cores.sobrePerigoFundo}; }
        `;
      case "neutro":
        return css`
          background: transparent;
          color: ${theme.cores.tinta};
          border-color: ${theme.cores.linha};
          &:hover:not(:disabled) { background: ${theme.cores.superficieSuave}; }
        `;
    }
  }}

  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

export const Mensagem = styled.p<{ $tipo: "erro" | "info" }>`
  margin: 12px 0 0;
  padding: 10px 14px;
  font-size: 0.9rem;
  border-radius: ${({ theme }) => theme.raios.md};
  background: ${({ $tipo, theme }) => ($tipo === "erro" ? theme.cores.perigoFundo : theme.cores.primariaFundo)};
  color: ${({ $tipo, theme }) => ($tipo === "erro" ? theme.cores.sobrePerigoFundo : theme.cores.sobrePrimariaFundo)};
`;

export const Lista = styled.ul`
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const ItemLista = styled.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: ${({ theme }) => theme.raios.lg};
  animation: ${entrar} ${({ theme }) => theme.movimento.entrada} both;
  transition:
    transform ${({ theme }) => theme.movimento.cartao},
    border-color ${({ theme }) => theme.movimento.cartao};

  &:hover {
    transform: translateY(-1px);
    border-color: ${({ theme }) => theme.cores.destaque};
  }
`;

export const Info = styled.div`
  display: grid;
  gap: 2px;
  min-width: 0;
`;

export const Destaque = styled.strong`
  font-weight: 600;
  color: ${({ theme }) => theme.cores.tinta};
`;

export const Suave = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

export const Acoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

export const Vazio = styled.div`
  padding: 28px 24px;
  text-align: center;
  color: ${({ theme }) => theme.cores.tintaSuave};
  background: ${({ theme }) => theme.cores.superficieSuave};
  border: 1.5px dashed ${({ theme }) => theme.cores.destaque};
  border-radius: ${({ theme }) => theme.raios.lg};
  animation: ${entrar} ${({ theme }) => theme.movimento.entrada} both;

  a {
    font-weight: 600;
    color: ${({ theme }) => theme.cores.primariaHover};
  }
`;

/** Retorno de uma ação na lista, com espaço antes dos itens. */
export const MensagemLista = styled(Mensagem)`
  margin: 0 0 16px;
`;

/** Linha com os filtros à esquerda e ações da lista (ex.: excluir cancelados) à direita. */
export const BarraLista = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
`;

export const Filtros = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Aba = styled.button<{ $ativa: boolean }>`
  min-height: 36px;
  padding: 0 16px;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  border-radius: ${({ theme }) => theme.raios.pilula};
  border: 1px solid ${({ $ativa, theme }) => ($ativa ? theme.cores.primaria : theme.cores.linha)};
  background: ${({ $ativa, theme }) => ($ativa ? theme.cores.primaria : theme.cores.superficie)};
  color: ${({ $ativa, theme }) => ($ativa ? "#fff" : theme.cores.tintaSuave)};
  transition:
    background-color ${({ theme }) => theme.movimento.estado},
    border-color ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ $ativa, theme }) => ($ativa ? theme.cores.primariaHover : theme.cores.superficieSuave)};
    border-color: ${({ $ativa, theme }) => ($ativa ? theme.cores.primariaHover : theme.cores.linha)};
  }
`;

/** Pedido de confirmação antes de uma ação destrutiva em massa. */
export const Confirmacao = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding: 14px 20px;
  background: ${({ theme }) => theme.cores.perigoFundo};
  border: 1px solid ${({ theme }) => theme.cores.destaque};
  border-radius: ${({ theme }) => theme.raios.lg};
  animation: ${entrar} ${({ theme }) => theme.movimento.entrada} both;
`;

export const TextoConfirmacao = styled.p`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.sobrePerigoFundo};
`;

const ROTULOS_STATUS: Record<StatusAgendamento, string> = {
  pendente: "Pendente",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

const StyledSelo = styled.span<{ $status: StatusAgendamento }>`
  padding: 3px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ $status, theme }) =>
    $status === "pendente"
      ? theme.cores.primariaFundo
      : $status === "concluido"
        ? theme.cores.sucessoFundo
        : theme.cores.superficieSuave};
  color: ${({ $status, theme }) =>
    $status === "pendente"
      ? theme.cores.sobrePrimariaFundo
      : $status === "concluido"
        ? theme.cores.sucesso
        : theme.cores.tintaSuave};
`;

export function Selo({ status }: { status: StatusAgendamento }) {
  return <StyledSelo $status={status}>{ROTULOS_STATUS[status]}</StyledSelo>;
}

export const CampoCheck = styled.label`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-weight: 600;
  cursor: pointer;

  input {
    width: 20px;
    height: 20px;
    accent-color: ${({ theme }) => theme.cores.primaria};
  }
`;
