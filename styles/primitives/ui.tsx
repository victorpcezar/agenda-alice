import { m } from "framer-motion";

import styled, { css } from "styled-components";
import type { StatusAgendamento } from "@/lib/tipos";

const MOBILE = "@media (max-width: 767px)";
const DESKTOP = "@media (min-width: 768px)";

export const Pagina = styled.main`
  max-width: var(--largura);
  margin: auto;
  padding: var(--lg) var(--margem) calc(var(--rodape) + var(--xxl));
`;
export const Titulo = styled.h1`
  font-size: var(--titulo);
  letter-spacing: -0.035em;
  line-height: 1.18;
`;
export const Descricao = styled.p`
  color: var(--tintaSuave);
  margin: var(--sm) 0 var(--lg);
`;
export const Painel = styled.section`
  margin: var(--lg) 0;
  border: 1px solid var(--linha);
  border-radius: var(--raio-lg);
  background: var(--superficie);
  padding: var(--xl);
  ${MOBILE} {
    padding: var(--lg);
  }
`;
export const TituloPainel = styled.h2`
  font-size: var(--subtitulo);
  margin-bottom: var(--md);
  letter-spacing: -0.02em;
`;
/** `$topo`: alinha os campos pelo topo (use quando algum campo tem atalhos abaixo e fica mais alto). */
export type ColunasFormulario = 2 | 3;

export const Formulario = styled.form<{
  $topo?: boolean;
  $colunas?: ColunasFormulario;
}>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--lg);
  align-items: ${({ $topo }) => ($topo ? "start" : "end")};

  ${DESKTOP} {
    grid-template-columns: repeat(
      ${({ $colunas = 3 }) => $colunas},
      minmax(0, 1fr)
    );
    gap: var(--lg) var(--xl);
  }
`;

export const LegendaAtalhos = styled.p`
  grid-column: 1/-1;
  color: var(--tintaSuave);
`;
export const AcoesFormulario = styled.div`
  display: flex;
  align-items: center;
  gap: var(--lg);
  flex-wrap: wrap;
  grid-column: 1/-1;
  ${MOBILE} {
    flex-direction: column;
    gap: var(--xs);
    button {
      width: 100%;
    }
  }
`;
export const Campo = styled.label`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--xs);
  min-width: 0;
  font-size: var(--corpo);
  font-weight: 600;
  color: ${({ theme }) => theme.cores.tinta};
`;

const controle = css`
  /* Largura da célula (não a intrínseca do <input>): evita transbordar colunas estreitas da grade. */
  width: 100%;
  min-width: 0;
  min-height: var(--toque);
  padding: 10px 14px;
  font: inherit;
  font-weight: 400;
  line-height: 1.25;
  color: ${({ theme }) => theme.cores.tinta};
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: var(--raio-md);
  transition:
    border-color ${({ theme }) => theme.movimento.estado},
    box-shadow ${({ theme }) => theme.movimento.estado};

  &::placeholder {
    color: ${({ theme }) => theme.cores.tintaSuave};
    opacity: 1;
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.cores.primaria};
    box-shadow: ${({ theme }) => theme.sombras.foco};
  }
`;

export const Input = styled.input<{ $erro?: boolean }>`
  ${controle}
  border-color: ${({ $erro, theme }) =>
    $erro ? theme.cores.perigo : theme.cores.linha};
  ${({ $erro, theme }) =>
    $erro && `box-shadow: 0 0 0 1px ${theme.cores.perigo};`}
`;

export const Select = styled.select`
  ${controle}
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  padding-right: 40px;
  background-image: ${({ theme }) =>
    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='${encodeURIComponent(theme.cores.tintaSuave)}' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`};
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 12px 8px;
`;

type Variante = "primario" | "perigo" | "perigoForte" | "neutro";

export const Botao = styled(m.button)<{
  $variante?: Variante;
  $pequeno?: boolean;
}>`
  min-height: var(--toque);
  padding: 0 ${({ $pequeno }) => ($pequeno ? "14px" : "22px")};
  font: inherit;
  font-size: var(--corpo);
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  border-radius: var(--raio-md);
  transition:
    background-color ${({ theme }) => theme.movimento.estado},
    border-color ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  ${({ $variante = "primario", theme }) => {
    switch ($variante) {
      case "primario":
        return css`
          background: ${theme.cores.primaria};
          color: var(--superficie);
          &:hover:not(:disabled) {
            background: ${theme.cores.primariaHover};
          }
        `;
      case "perigo":
        return css`
          background: transparent;
          color: ${theme.cores.perigo};
          border-color: ${theme.cores.destaque};
          &:hover:not(:disabled) {
            background: ${theme.cores.perigoFundo};
          }
        `;
      case "perigoForte":
        return css`
          background: ${theme.cores.perigo};
          color: var(--superficie);
          &:hover:not(:disabled) {
            background: ${theme.cores.sobrePerigoFundo};
          }
        `;
      case "neutro":
        return css`
          background: transparent;
          color: ${theme.cores.tinta};
          border-color: ${theme.cores.linha};
          &:hover:not(:disabled) {
            background: ${theme.cores.superficieSuave};
          }
        `;
    }
  }}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Mensagem = styled.p<{ $tipo: "erro" | "info" }>`
  margin: 12px 0 0;
  padding: 10px 14px;
  font-size: var(--corpo);
  border-radius: var(--raio-md);
  background: ${({ $tipo, theme }) =>
    $tipo === "erro" ? theme.cores.perigoFundo : theme.cores.primariaFundo};
  color: ${({ $tipo, theme }) =>
    $tipo === "erro"
      ? theme.cores.sobrePerigoFundo
      : theme.cores.sobrePrimariaFundo};
`;

export const Vazio = styled.div`
  display: grid;
  justify-items: center;
  gap: var(--md);
  padding: var(--xxl) 0;
  text-align: center;
`;
const ROTULOS_STATUS: Record<StatusAgendamento, string> = {
  pendente: "Pendente",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

export const Etiqueta = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--xs);
  font-size: var(--apoio);
  font-weight: 600;
  border-radius: var(--raio-sm);
  padding: 2px var(--sm);
  line-height: 1.35;
  background: var(--superficieSuave);
  color: var(--tintaSuave);
`;
const StyledSelo = styled(Etiqueta)<{ $status: StatusAgendamento }>`
  color: ${({ $status: s }) => (s === "concluido" ? "var(--sucesso)" : s === "pendente" ? "var(--pendente)" : "var(--perigo)")};
  background: ${({ $status: s }) => (s === "concluido" ? "var(--sucessoFundo)" : s === "pendente" ? "var(--pendenteFundo)" : "var(--perigoFundo)")};
  &::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;
export function Selo({ status }: { status: StatusAgendamento }) {
  return <StyledSelo $status={status}>{ROTULOS_STATUS[status]}</StyledSelo>;
}

export const CampoCheck = styled.label`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: var(--toque);
  font-weight: 600;
  cursor: pointer;

  input {
    appearance: none;
    display: grid;
    place-items: center;
    margin: 0;
    cursor: pointer;
    width: var(--toque);
    height: var(--toque);
    &::before {
      content: "";
      width: 22px;
      height: 22px;
      border: 1px solid var(--tintaSuave);
      border-radius: var(--raio-sm);
      display: grid;
      place-items: center;
    }
    &:checked::before {
      content: "✓";
      background: var(--primaria);
      color: var(--superficie);
      font-size: var(--corpo);
    }

    accent-color: ${({ theme }) => theme.cores.primaria};
  }
`;
