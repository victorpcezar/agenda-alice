import styled from "styled-components";
import Link from "next/link";
export const Linha = styled.div`
  display: flex;
  align-items: center;
  gap: var(--sm);
  flex-wrap: wrap;
`;
export const BuscaCadastro = styled(Linha)`
  @media (max-width: 520px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--xs);
  }
`;
export const TituloLista = styled(Linha)`
  justify-content: space-between;
  a {
    text-decoration: none;
  }
`;
export const Novo = styled(Link)`
  background: var(--primaria);
  color: var(--superficie);
  border-radius: var(--raio-md);
  font-weight: 600;
  padding: 0 var(--lg);
`;
export const Fixa = styled.div`
  position: sticky;
  top: var(--header);
  background: var(--fundo);
  padding: var(--sm) 0;
  z-index: 6;
`;
export const Pesquisa = styled.div`
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  align-items: center;
  svg {
    position: absolute;
    left: var(--md);
    pointer-events: none;
    color: var(--tintaSuave);
  }
  input {
    padding: var(--sm) 38px;
    font-size: var(--corpo);
    font-weight: 400;
  }
  input[role="combobox"] {
    padding-left: var(--md);
    padding-right: var(--toque);
    scroll-margin-top: 0;
  }
  input::-webkit-search-cancel-button {
    display: none;
  }
  button {
    position: absolute;
    right: 0;
    font-size: 1.45rem;
  }
  @media (max-width: 500px) {
    input:placeholder-shown {
      padding-right: var(--xs);
    }
  }
`;
export const Lista = styled.ul`
  list-style: none;
  padding: 0;
  background: var(--superficie);
`;
export const Grupo = styled.h2`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sm);
  position: sticky;
  top: calc(var(--header) + var(--filtros, 0px));
  z-index: 3;
  background: var(--primariaFundo);
  font-weight: 650;
  font-size: var(--apoio);
  line-height: 1.25;
  padding: 6px var(--md);
  min-height: 30px;
  small {
    font-weight: 500;
  }
  @media (max-width: 600px) {
    padding-inline: var(--sm);
  }
`;
export const Registro = styled.li`
  display: flex;
  align-items: center;
  gap: var(--md);
  min-height: 56px;
  padding: var(--xs) var(--xs) var(--xs) var(--md);
  border-bottom: 1px solid var(--linha);
  line-height: 1.28;
  &:hover {
    background: var(--fundo);
  }
  @media (max-width: 600px) {
    gap: var(--xs);
    padding-inline: var(--sm) 0;
  }
`;
export const Detalhe = styled.div`
  flex: 1;
  min-width: 0;
  strong,
  small {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;
export const Preco = styled.strong`
  max-width: 35%;
  overflow-wrap: anywhere;
  text-align: right;
  font-weight: 600;
`;
export const IconeBotao = styled.button`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: var(--raio-md);
  font-weight: 700;
  font-size: 1.3rem;
  &:hover {
    background: var(--primariaFundo);
  }
`;
export const Paginador = styled(Linha)`
  justify-content: center;
  gap: var(--lg);
  font-size: var(--apoio);
  padding-top: var(--md);
  button {
    font-weight: 600;
  }
`;
export const Contador = styled.span`
  color: var(--tintaSuave);
  font-size: var(--apoio);
`;
export const Opcoes = styled.div`
  display: grid;
  gap: var(--sm);
  margin-top: var(--md);
`;
export const Indicadores = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr));
  gap: 1px;
  background: var(--linha);
  border: 1px solid var(--linha);
  border-radius: var(--raio-md);
  overflow: hidden;
  margin: var(--md) 0;
  > div {
    background: var(--superficie);
    padding: var(--lg);
    display: grid;
    gap: var(--xs);
    justify-items: start;
  }
  strong {
    font-size: var(--subtitulo);
  }
  @media (max-width: 640px) {
    > div {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: var(--sm);
      padding: var(--md);
    }
  }
`;
