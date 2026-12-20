import { m } from "framer-motion";
import styled from "styled-components";
import type { StatusAgendamento } from "@/lib/tipos";

const MOBILE = "@media (max-width: 767px)";

/** Card do agendamento. A borda esquerda de 3px sinaliza o status de forma discreta. */
export const Cartao = styled(m.li)<{ $status: StatusAgendamento; $editando?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 4px;
  background: transparent;
  border: 0;
  border-bottom: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: 0;

  /* Card que está sendo editado no formulário. */
  ${({ $editando, theme }) =>
    $editando &&
    `
    background: ${theme.cores.superficieSuave};
  `}

  ${MOBILE} {
    padding: 14px 2px;
  }
`;

export const Topo = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  column-gap: 16px;
`;

export const Hora = styled.time<{ $apagado: boolean }>`
  min-width: 3.5rem;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
  color: ${({ $apagado, theme }) => ($apagado ? theme.cores.tintaSuave : theme.cores.tinta)};
`;

export const Dados = styled.div`
  display: grid;
  gap: 2px;
  min-width: 0;
`;

export const NomeCliente = styled.strong<{ $apagado: boolean }>`
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
  color: ${({ $apagado, theme }) => ($apagado ? theme.cores.tintaSuave : theme.cores.tinta)};
`;

export const Detalhe = styled.span`
  font-size: 1rem;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

export const Valor = styled.span<{ $apagado: boolean }>`
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  color: ${({ $apagado, theme }) => ($apagado ? theme.cores.tintaSuave : theme.cores.tinta)};
  text-decoration: ${({ $apagado }) => ($apagado ? "line-through" : "none")};
`;

export const Rodape = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 4px;
  border-top: 0;
`;

export const Sinais = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

/** Indicador discreto de horário fixo (repetido). */
export const Fixo = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  font-size: 0.8rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.tintaSuave};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: ${({ theme }) => theme.raios.pilula};

  svg {
    flex: none;
  }
`;

export const VisualmenteOculto = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const Acoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;

  ${MOBILE} {
    width: 100%;
    flex-direction: row;
    justify-content: flex-start;
    gap: 8px;
  }
`;

export const MenuOpcoes = styled.details`
  position: relative;
`;

export const ResumoMenu = styled.summary`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 14px;
  color: ${({ theme }) => theme.cores.tinta};
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  list-style: none;

  &::-webkit-details-marker { display: none; }
  &::after { content: "⌄"; margin-left: 8px; }
  &:focus-visible { outline: 3px solid ${({ theme }) => theme.cores.destaque}; outline-offset: 2px; }
`;

export const ConteudoMenu = styled.div`
  position: absolute;
  z-index: 10;
  top: calc(100% + 4px);
  right: 0;
  display: grid;
  min-width: 210px;
  padding: 6px;
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: 8px;

  ${MOBILE} { right: auto; left: 0; }
`;

export const AcaoMenu = styled.button<{ $perigo?: boolean }>`
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 48px;
  padding: 0 12px;
  color: ${({ $perigo, theme }) => ($perigo ? theme.cores.sobrePerigoFundo : theme.cores.tinta)};
  background: transparent;
  border: 0;
  border-radius: 6px;
  text-align: left;
  font: inherit;
  cursor: pointer;

  &:hover { background: ${({ theme }) => theme.cores.superficieSuave}; }
`;

/** Ações diretas com área de toque confortável. */
export const AcaoPrincipal = styled.div`
  display: flex;
  gap: 8px;

  ${MOBILE} {
    & > button {
      flex: 0 1 auto;
    }
  }
`;

/** Ações secundárias da linha. */
export const GrupoDestrutivo = styled.div<{ $separado: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding-left: ${({ $separado }) => ($separado ? "8px" : "0")};
  border-left: 0;

  ${MOBILE} {
    padding-left: 0;
    border-left: none;
    padding-top: 0;
    border-top: 0;

    & > button {
      flex: 1 1 auto;
    }
  }
`;
