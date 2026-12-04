import { m } from "framer-motion";
import Link from "next/link";
import styled from "styled-components";

export const Barra = styled.header`
  /* Safe-area: no Android/PWA em tela cheia, o fundo passa por trás da barra de status. */
  padding-top: env(safe-area-inset-top, 0px);
  background: ${({ theme }) => theme.cores.superficie};
  border-bottom: 1px solid ${({ theme }) => theme.cores.linha};

  /* Faixa decorativa de 5px, em degradê rosé. */
  &::before {
    content: "";
    display: block;
    height: 5px;
    background: linear-gradient(90deg, ${({ theme }) => theme.cores.destaque}, ${({ theme }) => theme.cores.primaria});
  }
`;

export const Conteudo = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
  max-width: 960px;
  margin: 0 auto;
  padding: 12px max(24px, env(safe-area-inset-right, 0px)) 0 max(24px, env(safe-area-inset-left, 0px));

  @media (max-width: 767px) {
    padding: 12px max(16px, env(safe-area-inset-right, 0px)) 0 max(16px, env(safe-area-inset-left, 0px));
  }
`;

export const Marca = styled.span`
  display: inline-flex;
  align-items: baseline;
  padding-bottom: 10px;
  font-family: ${({ theme }) => theme.fontes.titulo};
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.cores.tinta};
`;

export const Ponto = styled.span`
  margin-left: 3px;
  color: ${({ theme }) => theme.cores.primaria};
`;

export const Nav = styled.nav`
  display: flex;
  gap: 4px;
`;

export const ItemNav = styled(Link)`
  position: relative;
  padding: 10px 12px 12px;
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ theme }) => theme.cores.tinta};
  text-decoration: none;
  border-radius: ${({ theme }) => theme.raios.md} ${({ theme }) => theme.raios.md} 0 0;
  transition: background-color ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ theme }) => theme.cores.superficieSuave};
  }
`;

/** Indicador da aba ativa: barra arredondada de 3px que desliza entre as abas. */
export const Indicador = styled(m.span)`
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 0;
  height: 3px;
  border-radius: 3px;
  background: ${({ theme }) => theme.cores.primaria};
`;
