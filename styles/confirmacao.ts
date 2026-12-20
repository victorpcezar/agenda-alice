import styled, { css } from "styled-components";

export const DialogFundo = styled.div`
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgb(20 24 30 / 48%);
`;

export const DialogPainel = styled.section`
  width: min(100%, 440px);
  padding: 24px;
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: ${({ theme }) => theme.raios.lg};
  box-shadow: ${({ theme }) => theme.sombras.flutuante};

  @media (max-width: 767px) { padding: 20px 16px; }
`;

export const DialogTitulo = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.cores.tinta};
  font-size: 1.25rem;
  line-height: 1.35;
`;

export const DialogTexto = styled.p`
  margin: 10px 0 0;
  color: ${({ theme }) => theme.cores.tintaSuave};
  font-size: 1rem;
  line-height: 1.5;
`;

export const DialogAcoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;

  @media (max-width: 480px) { display: grid; }
`;

export const Botao = styled.button<{ $perigo?: boolean; $neutro?: boolean }>`
  flex: 1 1 150px;
  min-height: 48px;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: 8px;
  font: inherit;
  font-weight: 650;
  cursor: pointer;
  ${({ $perigo, $neutro, theme }) => $neutro ? css`
    color: ${theme.cores.tinta}; background: ${theme.cores.superficie}; border-color: ${theme.cores.linha};
    &:hover { background: ${theme.cores.superficieSuave}; }
  ` : $perigo ? css`
    color: #fff; background: ${theme.cores.perigo};
    &:hover { background: ${theme.cores.sobrePerigoFundo}; }
  ` : css`
    color: #fff; background: ${theme.cores.primaria};
    &:hover { background: ${theme.cores.primariaHover}; }
  `}
`;
