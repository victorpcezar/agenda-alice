import Link from "next/link";
import styled from "styled-components";

export const CabecalhoClientes = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: 560px) { align-items: stretch; flex-direction: column; }
`;

export const AcaoNovoCliente = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 18px;
  color: #ffffff;
  background: ${({ theme }) => theme.cores.primaria};
  border-radius: 8px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
`;

export const BuscaClientes = styled.div`
  display: grid;
  gap: 8px;
  max-width: 540px;
  margin: 16px 0 20px;
  font-size: 1rem;
  font-weight: 600;
`;

export const LinkCliente = styled(Link)`
  display: grid;
  align-content: center;
  gap: 5px;
  min-height: 48px;
  flex: 1;
  color: ${({ theme }) => theme.cores.tinta};
  text-decoration: none;
  overflow-wrap: anywhere;

  &:hover strong, &:focus-visible strong { text-decoration: underline; }
  strong { font-size: 1.0625rem; font-weight: 650; }
`;

export const DiaHistorico = styled.section`
  margin-top: 24px;
  &:first-of-type { margin-top: 8px; }
`;

export const TituloDiaHistorico = styled.h2`
  margin: 0;
  padding-bottom: 10px;
  color: ${({ theme }) => theme.cores.tinta};
  border-bottom: 1px solid ${({ theme }) => theme.cores.linha};
  font-size: 1.125rem;
`;

export const ListaHistorico = styled.ul`
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const LinhaHistorico = styled.li`
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  min-height: 64px;
  padding: 10px 2px;
  border-bottom: 1px solid ${({ theme }) => theme.cores.linha};

  @media (max-width: 560px) { grid-template-columns: 56px minmax(0, 1fr); }
`;

export const HoraHistorico = styled.time`
  color: ${({ theme }) => theme.cores.tinta};
  font-size: 1rem;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
`;

export const DetalheHistorico = styled.div`
  display: grid;
  gap: 4px;
  min-width: 0;
  overflow-wrap: anywhere;
`;

export const StatusHistorico = styled.span`
  color: ${({ theme }) => theme.cores.tintaSuave};
  font-size: 0.9375rem;
  text-align: right;
  @media (max-width: 560px) { grid-column: 2; text-align: left; }
`;
