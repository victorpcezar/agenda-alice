import styled from "styled-components";
import { Registro, Preco, Detalhe } from "../listas";
export const Atendimento = styled(Registro)`
  gap: var(--lg);
  @media (min-width: 1100px) and (max-height: 850px) {
    padding-block: 3px;
  }
  time {
    font-weight: 700;
    white-space: nowrap;
    min-width: 118px;
  }
  time span {
    color: var(--tintaSuave);
    font-weight: 500;
  }
  &[data-cancelado="true"] time,
  &[data-cancelado="true"] strong {
    text-decoration: line-through;
    color: var(--tintaSuave);
  }
  .sinais {
    display: flex;
    align-items: center;
    gap: var(--xs);
    flex-wrap: wrap;
    justify-content: flex-end;
    max-width: 34%;
  }
  .valor {
    min-width: 105px;
  }
  .acoes {
    display: flex;
    align-items: center;
    width: 164px;
    justify-content: flex-end;
    gap: var(--sm);
  }
  .concluir {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--xs);
    font-size: var(--apoio);
    font-weight: 650;
    border: 1px solid var(--destaque);
    border-radius: var(--raio-md);
    padding: 0 var(--sm);
    white-space: nowrap;
  }
  .concluir:hover {
    color: var(--superficie);
    background: var(--primaria);
  }
  .conflito {
    color: var(--pendente);
    font-size: var(--apoio);
    font-weight: 650;
  }
  @media (max-width: 960px) {
    gap: var(--sm);
    .acoes {
      width: 96px;
      gap: 0;
    }
    .concluir {
      padding: 0;
    }
    .concluir span {
      display: none;
    }
    time {
      min-width: 0;
    }
  }
  @media (max-width: 740px) {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) fit-content(38%) auto;
    gap: 1px var(--xs);
    min-height: 68px;
    padding: var(--xs) 0 var(--xs) var(--sm);
    time {
      grid-row: 1/3;
      grid-column: 1;
    }
    time span {
      display: block;
      font-size: var(--apoio);
    }
    ${Detalhe} {
      grid-area: 1/2;
    }
    ${Preco} {
      grid-area: 1/3;
      min-width: 0;
      max-width: 100%;
      font-size: var(--apoio);
    }
    .acoes {
      grid-row: 1/3;
      grid-column: 4;
    }
    .sinais {
      grid-row: 2;
      grid-column: 2/4;
      justify-content: start;
      max-width: none;
    }
    .sinais > span {
      padding: 1px var(--xs);
    }
    .sinais .conflito {
      padding: 0;
    }

    .sinais:has(.conflito:nth-last-child(3)) .conflito span {
      display: none;
    }
    @media (max-width: 380px) {
      .sinais:has(.conflito:nth-last-child(3)) > span {
        padding-inline: 1px;
        gap: 1px;
      }
      .sinais:has(.conflito:nth-last-child(3)) > span::before {
        display: none;
      }
    }

    &:not([data-pendente="true"]) .acoes {
      width: 48px;
    }
    &.grande ${Detalhe} {
      grid-column: 2/4;
    }
    &.grande ${Preco} {
      grid-area: 2/2/3/4;
      text-align: left;
    }
    &.grande .sinais {
      grid-area: 3/2/4/5;
    }
  }
`;
