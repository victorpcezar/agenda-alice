import styled from "styled-components";

export const LinhaFiltros = styled.div`
  display: grid;
  grid-template-columns: minmax(200px, 1fr) minmax(150px, 190px) minmax(150px, 190px) auto;
  align-items: end;
  gap: 12px;
  margin: 18px 0 24px;

  @media (max-width: 767px) {
    grid-template-columns: minmax(0, 1fr) minmax(130px, 0.7fr);
    margin: 16px 0 20px;
  }

  & > button { min-height: 48px; white-space: nowrap; }
`;

export const NavegacaoDias = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: -8px 0 22px;
`;

export const BotaoDia = styled.button<{ $ativo?: boolean }>`
  min-width: 72px;
  min-height: 48px;
  padding: 0 14px;
  color: ${({ $ativo, theme }) => ($ativo ? "#ffffff" : theme.cores.tinta)};
  background: ${({ $ativo, theme }) => ($ativo ? theme.cores.primaria : theme.cores.superficie)};
  border: 1px solid ${({ $ativo, theme }) => ($ativo ? theme.cores.primaria : theme.cores.linha)};
  border-radius: 8px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
`;
