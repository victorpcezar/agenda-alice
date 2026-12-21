import { m } from "framer-motion";
import styled from "styled-components";

export const Secao = styled(m.section)`
  margin-bottom: 26px;
`;

export const CabecalhoDia = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
  padding-bottom: 10px;
  margin-bottom: 0;
  border-bottom: 1px solid ${({ theme }) => theme.cores.linha};
`;

export const TituloDia = styled.h2`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  color: ${({ theme }) => theme.cores.tinta};
`;

export const Referencia = styled.span`
  font-weight: 700;
`;

export const DataDia = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

export const Contagem = styled.span`
  padding: 0;
  font-size: 1rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.tintaSuave};
  background: transparent;
`;

export const ListaDia = styled.ul`
  display: grid;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
`;
