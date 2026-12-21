import styled from "styled-components";

const DESKTOP = "@media (min-width: 768px)";

/**
 * Mobile: "Buscar" ocupa a linha toda; "Data" e "Limpar" dividem a linha de baixo.
 * Desktop: tudo numa linha só (Buscar | Data | Limpar). A coluna do Limpar tem sempre a mesma largura
 * (o botão fica desabilitado sem filtro), então nada pula nem encolhe enquanto se digita.
 */
export const Busca = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  align-items: end;
  margin-bottom: 20px;

  & > :first-child {
    grid-column: 1 / -1;
  }

  & > button {
    white-space: nowrap;
  }

  ${DESKTOP} {
    grid-template-columns: minmax(0, 1fr) 200px auto;
    gap: 12px 16px;

    & > :first-child {
      grid-column: auto;
    }
  }
`;

/** Mensagem de data inválida: ocupa uma linha própria e não desalinha o botão. */
export const Ajuda = styled.span`
  grid-column: 1 / -1;
  margin-top: -4px;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.cores.sobrePerigoFundo};
`;
