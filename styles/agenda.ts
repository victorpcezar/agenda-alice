import styled from "styled-components";
import Link from "next/link";

export const CabecalhoAgenda = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: 560px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

export const BotaoLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 20px;
  border-radius: 8px;
  background: ${({ theme }) => theme.cores.primaria};
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  &:hover { background: ${({ theme }) => theme.cores.primariaHover}; }
`;
