import Link from "next/link";
import styled, { css } from "styled-components";

const MOBILE = "@media (max-width: 767px)";

export const AppShell = styled.div`
  min-height: 100dvh;
`;

export const Sidebar = styled.aside<{ $compact?: boolean }>`
  position: fixed;
  z-index: 20;
  inset: 0 auto 0 0;
  display: flex;
  width: ${({ $compact }) => ($compact ? "76px" : "248px")};
  flex-direction: column;
  padding: 26px 16px 20px;
  padding-inline: ${({ $compact }) => ($compact ? "4px" : "16px")};
  background: ${({ theme }) => theme.cores.superficie};
  border-right: 1px solid ${({ theme }) => theme.cores.linha};

  html[data-menu-compact="true"] & { width: 76px; padding-inline: 4px; }

  ${MOBILE} { display: none; }
`;

export const MarcaLinha = styled.div<{ $compact?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $compact }) => ($compact ? "center" : "space-between")};
  gap: ${({ $compact }) => ($compact ? "0" : "8px")};
  min-height: 48px;
  padding-inline: ${({ $compact }) => ($compact ? "0" : "8px")};
  margin-bottom: 24px;

  & > div {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 44px;
    padding: 0;
    margin: 0;
    gap: 8px;
    font-size: 1rem;
    overflow-wrap: normal;
  }

  html[data-menu-compact="true"] & { justify-content: center; gap: 0; padding-inline: 0; }
  html[data-menu-compact="true"] & > div { gap: 8px; padding: 0; margin: 0; font-size: 1rem; }
`;

export const NomeMarca = styled.span<{ $compact?: boolean }>`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  ${({ $compact }) => $compact && "display: none;"}
  html[data-menu-compact="true"] & { display: none; }
`;

export const ToggleMenu = styled.button`
  position: relative;
  display: grid;
  flex: 0 0 40px;
  width: 40px;
  height: 40px;
  place-items: center;
  padding: 0;
  color: ${({ theme }) => theme.cores.tinta};
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  &:hover { background: ${({ theme }) => theme.cores.superficieSuave}; }
  svg { width: 24px; height: 24px; }
  &::after {
    content: attr(data-tooltip);
    position: absolute;
    z-index: 50;
    top: 50%;
    left: calc(100% + 8px);
    padding: 8px 10px;
    color: #fff;
    background: #202124;
    border-radius: 6px;
    font-size: 0.8125rem;
    font-weight: 500;
    line-height: 1.2;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transform: translateY(-50%);
    transition: opacity 120ms ease;
  }
  &:hover::after, &:focus-visible::after { opacity: 1; }
  ${MOBILE} { display: none; }
`;

export const TextoNav = styled.span<{ $compact?: boolean }>`
  ${({ $compact }) => $compact && "display: none;"}
  html[data-menu-compact="true"] & { display: none; }
`;

export const Marca = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 10px;
  margin-bottom: 32px;
  color: ${({ theme }) => theme.cores.tinta};
  font-family: ${({ theme }) => theme.fontes.titulo};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`;

export const MarcaIcone = styled.span<{ $compact?: boolean }>`
  display: grid;
  flex: 0 0 ${({ $compact }) => ($compact ? "28px" : "36px")};
  width: ${({ $compact }) => ($compact ? "28px" : "36px")};
  height: ${({ $compact }) => ($compact ? "28px" : "36px")};
  place-items: center;
  border-radius: 12px;
  background: ${({ theme }) => theme.cores.superficieSuave};
  color: ${({ theme }) => theme.cores.primaria};
  font-family: ${({ theme }) => theme.fontes.titulo};
  font-size: ${({ $compact }) => ($compact ? "0.95rem" : "1.1rem")};
  ${({ $compact }) => $compact && css`border-radius: 9px;`}
  html[data-menu-compact="true"] & { flex-basis: 28px; width: 28px; height: 28px; border-radius: 9px; }
`;

export const Nav = styled.nav<{ $compact?: boolean }>`
  display: grid;
  align-content: start;
  gap: 24px;
`;

export const GrupoNav = styled.div`
  display: grid;
  gap: 5px;
`;

export const TituloGrupo = styled.p<{ $compact?: boolean }>`
  margin: 0 0 5px;
  padding: 0 12px;
  color: ${({ theme }) => theme.cores.tintaSuave};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  ${({ $compact }) => $compact && "display: none;"}
  html[data-menu-compact="true"] & { display: none; }
`;

export const ItemNav = styled(Link)<{ $ativo: boolean; $compact?: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ $compact }) => ($compact ? "0" : "13px")};
  min-height: 46px;
  padding: 0 13px;
  color: ${({ $ativo, theme }) => ($ativo ? theme.cores.tinta : theme.cores.tintaSuave)};
  background: ${({ $ativo, theme }) => ($ativo ? theme.cores.superficieSuave : "transparent")};
  border-radius: 12px;
  border-left: 3px solid ${({ $ativo, theme }) => ($ativo ? theme.cores.primaria : "transparent")};
  font-weight: ${({ $ativo }) => ($ativo ? 700 : 500)};
  text-decoration: none;
  ${({ $compact }) => $compact && "justify-content: center; padding-inline: 0;"}

  html[data-menu-compact="true"] & { justify-content: center; padding-inline: 0; gap: 0; }

  &:hover { background: ${({ theme }) => theme.cores.superficieSuave}; }
`;

export const IconeNav = styled.span<{ $ativo: boolean }>`
  display: inline-flex;
  color: ${({ $ativo, theme }) => ($ativo ? theme.cores.primaria : theme.cores.tintaSuave)};
  svg { width: 21px; height: 21px; }
`;

export const MobileHeader = styled.header`
  display: none;
  ${MOBILE} {
    position: sticky;
    z-index: 15;
    top: 0;
    display: flex;
    width: 100%;
    max-width: none;
    align-items: center;
    min-height: calc(64px + env(safe-area-inset-top, 0px));
    margin: 0;
    padding: env(safe-area-inset-top, 0px) max(16px, env(safe-area-inset-right, 0px)) 0 max(16px, env(safe-area-inset-left, 0px));
    background: ${({ theme }) => theme.cores.superficie};
    border-bottom: 1px solid ${({ theme }) => theme.cores.linha};
    border-radius: 0;

    & > div {
      width: 100%;
      min-width: 0;
      min-height: 48px;
      padding: 0;
      margin: 0;
      overflow-wrap: normal;
    }
  }
`;

export const Conteudo = styled.div<{ $compact?: boolean }>`
  min-height: 100dvh;
  margin-left: ${({ $compact }) => ($compact ? "76px" : "248px")};
  html[data-menu-compact="true"] & { margin-left: 76px; }

  ${MOBILE} {
    width: 100%;
    margin-left: 0;
    html[data-menu-compact="true"] & { width: 100%; margin-left: 0; }
  }
`;

export const NavegacaoMobile = styled.nav`
  display: none;
  ${MOBILE} {
    position: fixed;
    z-index: 30;
    inset: auto 0 0;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 2px;
    padding: 8px 8px calc(8px + env(safe-area-inset-bottom, 0px));
    background: ${({ theme }) => theme.cores.superficie};
    border-top: 1px solid ${({ theme }) => theme.cores.linha};
  }
`;

export const ItemNavMobile = styled(Link)<{ $ativo: boolean; $principal?: boolean }>`
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 3px;
  min-width: 48px;
  min-height: 52px;
  padding: 4px 2px;
  color: ${({ $principal, $ativo, theme }) => ($principal ? "#ffffff" : $ativo ? theme.cores.primariaHover : theme.cores.tintaSuave)};
  background: ${({ $principal, theme }) => ($principal ? theme.cores.primaria : "transparent")};
  border-radius: 10px;
  text-decoration: none;
  font-size: 0.64rem;
  font-weight: ${({ $ativo }) => ($ativo ? 700 : 500)};

  svg { width: 21px; height: 21px; }

  ${({ $principal }) => $principal && css`
    justify-self: center;
    width: 56px;
    min-height: 56px;
    margin-top: -14px;
    border-radius: 12px;
    font-weight: 700;
    svg { width: 24px; height: 24px; }
  `}
`;
