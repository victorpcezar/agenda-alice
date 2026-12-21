import styled from "styled-components";
export const Rankings = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--lg);
  ol {
    padding-left: var(--xl);
  }
  li {
    border-top: 1px solid var(--linha);
    padding: var(--sm) 0;
  }
  li strong {
    float: right;
    margin-left: var(--sm);
  }
  @media (max-width: 680px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }
`;
export const Semanas = styled.details`
  margin-top: var(--md);
  summary {
    min-height: var(--toque);
    line-height: var(--toque);
    font-weight: 600;
    cursor: pointer;
  }
  div {
    display: grid;
    grid-template-columns: 8em 1fr 2em;
    align-items: center;
    gap: var(--sm);
    font-size: var(--apoio);
    margin-bottom: var(--sm);
  }
  progress {
    accent-color: var(--primaria);
    width: 100%;
    min-width: 0;
    height: var(--lg);
  }
`;
