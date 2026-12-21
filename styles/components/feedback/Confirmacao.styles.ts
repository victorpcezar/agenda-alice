import styled from "styled-components";
export const Janela = styled.dialog`
  width: min(460px, calc(100% - var(--xl)));
  max-width: none;
  max-height: 90dvh;
  padding: var(--lg);
  background: var(--superficie);
  color: var(--tinta);
  border-radius: var(--raio-lg);
  border: 0;
  &::backdrop {
    background: var(--mascara);
  }
  form {
    grid-template-columns: minmax(0, 1fr);
    margin-top: var(--md);
  }
  header {
    display: flex;
    gap: var(--xs);
    justify-content: space-between;
    align-items: center;
  }
  h2 {
    font-size: var(--subtitulo);
    line-height: 1.25;
  }
  p {
    color: var(--tintaSuave);
    margin: var(--sm) 0;
  }
`;
