import { m } from "framer-motion";
import styled from "styled-components";

export const Secao = styled(m.section)`
  margin-bottom: 28px;
`;

export const CabecalhoDia = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
  margin-bottom: 12px;
`;

export const TituloDia = styled.h2`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.cores.tinta};
`;

export const Referencia = styled.span`
  font-weight: 700;
`;

export const DataDia = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

export const Contagem = styled.span`
  padding: 2px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.cores.tintaSuave};
  background: ${({ theme }) => theme.cores.superficieSuave};
  border-radius: ${({ theme }) => theme.raios.pilula};
`;

export const ListaDia = styled.ul`
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`;
