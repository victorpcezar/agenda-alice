import styled from "styled-components";
export const Seletor = styled.div`
  min-width: 0;
  > button {
    font-weight: 600;
    font-size: var(--apoio);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  [role="listbox"] {
    max-height: min(35dvh, 300px);
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--linha);
    border-radius: var(--raio-md);
    margin-top: var(--xs);
    scroll-padding: 0;
  }
  [role="option"] {
    padding: var(--sm) var(--md);
    cursor: pointer;
    border-bottom: 1px solid var(--linha);
    min-height: var(--toque);
  }
  [role="option"] strong {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  [role="option"]:last-child {
    border: 0;
  }
  [role="option"]:hover,
  [aria-selected="true"] {
    background: var(--primariaFundo);
  }
  small {
    display: block;
  }
`;
export const Grade = styled.div`
  grid-column: 1/-1;
  > div {
    margin-top: var(--sm);
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--sm);
  }
  button {
    border: 1px solid var(--destaque);
    border-radius: var(--raio-md);
    font-weight: 600;
    line-height: 1.3;
  }
  button small {
    display: block;
    font-weight: 400;
  }
  button[aria-pressed="true"] {
    background: var(--primaria);
    color: var(--superficie);
  }
  button[aria-pressed="true"] small {
    color: inherit;
  }
  button:disabled {
    opacity: 1;
    background: var(--superficieSuave);
    color: var(--tintaSuave);
    border-color: transparent;
  }
  @media (max-width: 700px) {
    > div {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
`;
export const DataComHoje = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--sm);
  > button {
    border-radius: var(--raio-md);
    border: 1px solid var(--linha);
    padding: 0 var(--md);
    font-size: var(--apoio);
  }
`;
