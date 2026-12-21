import styled from "styled-components";

export const Topo = styled.header`
  position: fixed;
  z-index: 10;
  inset: 0 0 auto;
  background: var(--superficie);
  border-bottom: 1px solid var(--linha);
  padding-top: env(safe-area-inset-top);
  height: var(--header);
  > div {
    display: flex;
    margin: auto;
    align-items: center;
    height: 100%;
    max-width: var(--largura);
    padding: 0 var(--margem);
    justify-content: space-between;
  }
  strong {
    display: flex;
    align-items: center;
    gap: var(--sm);
    font-size: 1.25rem;
    letter-spacing: -0.04em;
  }
  strong span {
    display: grid;
    place-items: center;
    background: var(--primaria);
    color: var(--superficie);
    width: 32px;
    height: 32px;
    border-radius: var(--raio-md);
    font-size: var(--subtitulo);
  }
  time {
    display: none;
  }
  .mobile {
    display: none;
  }
  a[data-novo] {
    order: 1;
  }
  nav {
    display: flex;
    gap: var(--xs);
    align-items: center;
  }
  a {
    text-decoration: none;
    font-weight: 600;
    gap: var(--sm);
    border-radius: var(--raio-md);
    padding: 0 var(--md);
    color: var(--tintaSuave);
  }
  a:hover {
    background: var(--superficieSuave);
  }
  a[aria-current],
  a[data-novo] {
    background: var(--primaria);
    color: var(--superficie);
  }
  a[data-novo] {
    margin-left: var(--lg);
  }
  svg {
    width: 20px;
    height: 20px;
  }
  @media (max-width: 900px) {
    .desktop {
      display: none;
    }
    .mobile {
      display: block;
    }
    a[data-novo] {
      order: 0;
    }
    time {
      display: block;
      font-size: var(--apoio);
      color: var(--tintaSuave);
    }
    nav {
      position: fixed;
      inset: auto 0 0;
      background: var(--superficie);
      border-top: 1px solid var(--linha);
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 0;
      padding: var(--xs) 0 calc(var(--xs) + env(safe-area-inset-bottom));
    }
    a {
      flex-direction: column;
      justify-content: center;
      gap: 2px;
      font-size: var(--apoio);
      padding: 0;
      min-height: 58px;
      letter-spacing: -0.035em;
    }
    a[data-novo] {
      margin: 0;
      justify-self: center;
      border-radius: 50%;
      width: 54px;
      min-height: 54px;
    }
    a[data-novo] svg {
      width: 30px;
      height: 30px;
    }
    a[data-novo] span {
      display: none;
    }
    svg {
      width: 23px;
      height: 23px;
    }
  }
`;
export const Voltar = styled.button`
  position: fixed;
  right: var(--margem);
  bottom: var(--rodape);
  border-radius: 50%;
  background: var(--primaria);
  color: var(--superficie);
  z-index: 4;
  font-size: 1.4rem;
`;
