import styled from "styled-components";
import { Linha } from "../listas";
export const DataFlex = styled.div`
  display: flex;
  position: relative;
  align-items: center;
  > button {
    position: absolute;
    right: 0;
    display: grid;
    place-items: center;
  }
  input:first-child {
    padding-right: var(--toque);
  }
  dialog {
    width: min(400px, 100%);
    padding: var(--sm);
  }
`;
export const Calendario = styled.div`
  header,
  footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  header button {
    font-size: var(--subtitulo);
  }
  > div {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    text-align: center;
  }
  button {
    min-width: 0;
    border-radius: var(--raio-md);
  }
  header button,
  footer button {
    min-width: var(--toque);
  }
  button:hover {
    background: var(--primariaFundo);
  }
  button[aria-current] {
    border: 1px solid var(--primaria);
  }
  button[aria-pressed="true"] {
    color: var(--superficie);
    background: var(--primaria);
  }
`;
export const Chips = styled(Linha)`
  gap: var(--xs);
  button {
    font-size: var(--apoio);
    font-weight: 600;
    padding: 0 var(--md);
    border-radius: var(--raio-md);
    border: 1px solid var(--linha);
    background: var(--superficie);
  }
  &.status {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  button:hover {
    border-color: var(--tintaSuave);
  }
  button[aria-pressed="true"] {
    color: var(--superficie);
    background: var(--primaria);
    border-color: var(--primaria);
  }
`;
export const Filtros = styled.div`
  display: flex;
  align-items: center;
  gap: var(--md);
  .filtrar {
    display: none;
  }
  h1 {
    display: none;
  }
  @media (min-width: 1100px) and (max-height: 850px) {
    h1 {
      display: block;
      font-size: 1.75rem;
    }
  }
  @media (max-width: 1000px) {
    .desktop {
      display: none;
    }
    .filtrar {
      display: flex;
    }
    gap: var(--sm);
  }
`;
export const Resumo = styled(Linha)`
  justify-content: space-between;
  margin-top: var(--xs);
  @media (min-width: 1100px) and (max-height: 850px) {
    margin-top: 0;
  }

  .mobile {
    display: none;
  }
  button {
    font-size: var(--apoio);
    font-weight: 600;
  }
  @media (max-width: 1000px) {
    .mobile {
      display: flex;
      align-items: center;
    }
    .mobile button {
      padding: 0 var(--sm);
    }
    .desktop {
      display: none;
    }
    gap: 0 var(--xs);
  }
`;

export const AgendaCompacta = styled.div`
  @media (min-width: 1100px) and (max-height: 850px) {
    > main {
      padding-top: 0;
    }
    > main > h1 {
      display: none;
    }
    [role="search"] {
      padding: var(--xs) 0;
    }
  }
`;
