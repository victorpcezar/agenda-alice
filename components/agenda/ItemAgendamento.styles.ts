import { m } from "framer-motion";
import styled from "styled-components";
import type { StatusAgendamento } from "@/lib/tipos";

const MOBILE = "@media (max-width: 767px)";

/** Card do agendamento. A borda esquerda de 3px sinaliza o status de forma discreta. */
export const Cartao = styled(m.li)<{ $status: StatusAgendamento; $editando?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 20px;
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-left: 3px solid
    ${({ $status, theme }) =>
      $status === "pendente"
        ? theme.cores.destaque
        : $status === "concluido"
          ? theme.cores.sucesso
          : theme.cores.linha};
  border-radius: ${({ theme }) => theme.raios.lg};
  transition: border-color ${({ theme }) => theme.movimento.cartao};

  /* Card que está sendo editado no formulário. */
  ${({ $editando, theme }) =>
    $editando &&
    `
    border-top-color: ${theme.cores.primaria};
    border-right-color: ${theme.cores.primaria};
    border-bottom-color: ${theme.cores.primaria};
    box-shadow: ${theme.sombras.foco};
  `}

  &:hover {
    border-top-color: ${({ theme }) => theme.cores.destaque};
    border-right-color: ${({ theme }) => theme.cores.destaque};
    border-bottom-color: ${({ theme }) => theme.cores.destaque};
  }

  ${MOBILE} {
    padding: 14px 16px;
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
  font-size: 0.875rem;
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
  padding-top: 12px;
  border-top: 1px solid ${({ theme }) => theme.cores.linha};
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
  gap: 16px;

  ${MOBILE} {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
`;

/** Ações de rotina (Concluir e Editar): juntas, longe das destrutivas; dividem a largura no mobile. */
export const AcaoPrincipal = styled.div`
  display: flex;
  gap: 8px;

  ${MOBILE} {
    & > button {
      flex: 1;
    }
  }
`;

/** Ações destrutivas, separadas da principal por divisória e espaço extra (evita toque errado). */
export const GrupoDestrutivo = styled.div<{ $separado: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding-left: ${({ $separado }) => ($separado ? "16px" : "0")};
  border-left: ${({ $separado, theme }) => ($separado ? `1px solid ${theme.cores.linha}` : "none")};

  ${MOBILE} {
    padding-left: 0;
    border-left: none;
    padding-top: ${({ $separado }) => ($separado ? "12px" : "0")};
    border-top: ${({ $separado, theme }) => ($separado ? `1px solid ${theme.cores.linha}` : "none")};

    & > button {
      flex: 1 1 auto;
    }
  }
`;
