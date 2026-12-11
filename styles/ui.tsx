import { m } from "framer-motion";
import type { ReactNode } from "react";
import styled, { css } from "styled-components";
import { TRANSICAO } from "@/styles/movimento";
import type { StatusAgendamento } from "@/lib/tipos";

const MOBILE = "@media (max-width: 767px)";
const DESKTOP = "@media (min-width: 768px)";

export const Pagina = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 32px max(24px, env(safe-area-inset-right, 0px)) calc(72px + env(safe-area-inset-bottom, 0px))
    max(24px, env(safe-area-inset-left, 0px));

  ${MOBILE} {
    padding: 24px max(16px, env(safe-area-inset-right, 0px)) calc(56px + env(safe-area-inset-bottom, 0px))
      max(16px, env(safe-area-inset-left, 0px));
  }
`;

export const Titulo = styled.h1`
  margin: 0 0 8px;
  font-family: ${({ theme }) => theme.fontes.titulo};
  font-size: clamp(1.75rem, 4vw, 2.25rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.cores.tinta};
`;

export const Descricao = styled.p`
  margin: 0 0 28px;
  max-width: 60ch;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

/** Faixa discreta com o resumo do dia (tela Agenda). */
export const ResumoHoje = styled.p`
  display: inline-block;
  margin: 0 0 28px;
  padding: 8px 16px;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.tintaSuave};
  background: ${({ theme }) => theme.cores.superficieSuave};
  border-radius: ${({ theme }) => theme.raios.pilula};
`;

export const Painel = styled.section<{ $destaque?: boolean }>`
  margin-bottom: 32px;
  padding: 24px;
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ $destaque, theme }) => ($destaque ? theme.cores.primaria : theme.cores.linha)};
  border-radius: ${({ theme }) => theme.raios.lg};
  box-shadow: ${({ theme }) => theme.sombras.cartao};

  ${MOBILE} {
    padding: 20px 16px;
  }
`;

export const TituloPainel = styled.h2`
  margin: 0 0 16px;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.35;
  color: ${({ theme }) => theme.cores.tinta};
`;

/** `$topo`: alinha os campos pelo topo (use quando algum campo tem atalhos abaixo e fica mais alto). */
export type ColunasFormulario = 2 | 3;

export const Formulario = styled.form<{ $topo?: boolean; $colunas?: ColunasFormulario }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  align-items: ${({ $topo }) => ($topo ? "start" : "end")};

  ${DESKTOP} {
    grid-template-columns: repeat(${({ $colunas = 3 }) => $colunas}, minmax(0, 1fr));
    gap: 16px 20px;
  }
`;

/** Campo + atalhos logo abaixo. */
export const CampoComAtalhos = styled.div`
  display: grid;
  gap: 8px;
`;

export const Atalhos = styled.div`
  display: flex;
  gap: 8px;
  /* Espaço para o anel de foco não ser cortado pelo overflow. */
  padding: 3px;
  margin: -3px;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
`;

/** Chip de atalho (Hoje, Amanhã, 09:00…). Preenche o campo; nunca envia o formulário. */
export const Atalho = styled(m.button).attrs({ whileTap: { scale: 0.96 } })<{ $ativo?: boolean; $ocupado?: boolean }>`
  flex: none;
  min-height: 32px;
  padding: 0 10px;
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  color: ${({ $ativo, theme }) => ($ativo ? theme.cores.sobrePrimariaFundo : theme.cores.tintaSuave)};
  background: ${({ $ativo, theme }) => ($ativo ? theme.cores.primariaFundo : theme.cores.superficie)};
  border: 1px solid ${({ $ativo, theme }) => ($ativo ? theme.cores.destaque : theme.cores.linha)};
  border-radius: ${({ theme }) => theme.raios.pilula};
  transition:
    background-color ${({ theme }) => theme.movimento.estado},
    border-color ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  /* Horário que já tem agendamento pendente na data escolhida. */
  ${({ $ocupado, theme }) =>
    $ocupado &&
    `
    &::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      margin-right: 6px;
      vertical-align: middle;
      border-radius: 50%;
      background: ${theme.cores.primaria};
    }
  `}

  &:hover:not(:disabled) {
    background: ${({ $ativo, theme }) => ($ativo ? theme.cores.primariaFundo : theme.cores.superficieSuave)};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    text-decoration: line-through;
  }

  /* Toque: alvo mínimo confortável (44px). */
  @media (pointer: coarse) {
    min-height: 44px;
    padding: 0 14px;
  }
`;

/** Explica os indicadores dos chips de horário. */
export const LegendaAtalhos = styled.p`
  margin: 0;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

/** Rodapé do formulário: horário fixo, resumo e botões, separados dos campos por uma linha. */
export const RodapeFormulario = styled.div`
  grid-column: 1 / -1;
  display: grid;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.cores.linha};
`;

/** Frequência e quantidade da série (aparecem com "Horário fixo"). */
export const OpcoesSerie = styled(m.div)`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;

  ${DESKTOP} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 20px;
  }
`;

/** Resumo discreto antes do envio. */
export const ResumoAgendamento = styled.p`
  margin: 0;
  padding: 10px 14px;
  font-size: 0.9rem;
  line-height: 1.45;
  color: ${({ theme }) => theme.cores.tinta};
  background: ${({ theme }) => theme.cores.superficieSuave};
  border-radius: ${({ theme }) => theme.raios.md};
`;

export const AvisoResumo = styled.span`
  display: block;
  margin-top: 4px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.sobrePerigoFundo};
`;

/** Linha final: dica do que falta (à esquerda) e botões (à direita). */
export const LinhaEnvio = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const DicaEnvio = styled.span`
  flex: 1 1 220px;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

/** Botões do formulário (ex.: Agendar e Cancelar edição). */
export const AcoesFormulario = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  & > button {
    flex: 0 1 auto;
    min-width: 200px;
  }

  ${DESKTOP} {
    margin-left: auto;
  }

  ${MOBILE} {
    width: 100%;

    & > button {
      flex: 1 1 100%;
    }
  }
`;

/** Aviso do modo de edição, no topo do formulário. */
export const BannerEdicao = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 16px;
  padding: 10px 14px;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.cores.sobrePrimariaFundo};
  background: ${({ theme }) => theme.cores.primariaFundo};
  border-radius: ${({ theme }) => theme.raios.md};
`;

export const Campo = styled.label`
  display: grid;
  gap: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.cores.tinta};
`;

const controle = css`
  /* Largura da célula (não a intrínseca do <input>): evita transbordar colunas estreitas da grade. */
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 10px 14px;
  font: inherit;
  font-weight: 400;
  line-height: 1.25;
  color: ${({ theme }) => theme.cores.tinta};
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: ${({ theme }) => theme.raios.md};
  transition:
    border-color ${({ theme }) => theme.movimento.estado},
    box-shadow ${({ theme }) => theme.movimento.estado};

  &::placeholder {
    color: ${({ theme }) => theme.cores.tintaSuave};
    opacity: 0.75;
  }

  /* Data e hora nativas: mesma caixa dos demais campos; o formato vem do idioma do sistema (pt-BR). */
  &[type="date"],
  &[type="time"] {
    appearance: none;
    -webkit-appearance: none;
  }

  &::-webkit-date-and-time-value {
    text-align: left;
  }

  &::-webkit-calendar-picker-indicator {
    cursor: pointer;
    opacity: 0.6;
  }

  &::-webkit-calendar-picker-indicator:hover {
    opacity: 1;
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.cores.primaria};
    box-shadow: ${({ theme }) => theme.sombras.foco};
  }
`;

export const Input = styled.input`
  ${controle}
`;

export const Select = styled.select`
  ${controle}
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  padding-right: 40px;
  background-image: ${({ theme }) =>
    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='${encodeURIComponent(theme.cores.tintaSuave)}' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`};
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 12px 8px;
`;

type Variante = "primario" | "perigo" | "perigoForte" | "neutro";

export const Botao = styled(m.button).attrs({ whileTap: { scale: 0.97 } })<{
  $variante?: Variante;
  $pequeno?: boolean;
}>`
  min-height: ${({ $pequeno }) => ($pequeno ? "36px" : "44px")};
  padding: 0 ${({ $pequeno }) => ($pequeno ? "14px" : "22px")};
  font: inherit;
  font-size: ${({ $pequeno }) => ($pequeno ? "0.875rem" : "1rem")};
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  border-radius: ${({ $variante = "primario", theme }) =>
    $variante === "perigo" ? theme.raios.md : theme.raios.pilula};
  transition:
    background-color ${({ theme }) => theme.movimento.estado},
    border-color ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  ${({ $variante = "primario", theme }) => {
    switch ($variante) {
      case "primario":
        return css`
          background: ${theme.cores.primaria};
          color: #fff;
          &:hover:not(:disabled) { background: ${theme.cores.primariaHover}; }
        `;
      case "perigo":
        return css`
          background: transparent;
          color: ${theme.cores.perigo};
          border-color: ${theme.cores.destaque};
          &:hover:not(:disabled) { background: ${theme.cores.perigoFundo}; }
        `;
      case "perigoForte":
        return css`
          background: ${theme.cores.perigo};
          color: #fff;
          &:hover:not(:disabled) { background: ${theme.cores.sobrePerigoFundo}; }
        `;
      case "neutro":
        return css`
          background: transparent;
          color: ${theme.cores.tinta};
          border-color: ${theme.cores.linha};
          &:hover:not(:disabled) { background: ${theme.cores.superficieSuave}; }
        `;
    }
  }}

  &:disabled { opacity: 0.5; cursor: not-allowed; }

  /* Toque: alvo mínimo confortável (44px). */
  @media (pointer: coarse) {
    min-height: 44px;
  }
`;

export const Mensagem = styled.p<{ $tipo: "erro" | "info" }>`
  margin: 12px 0 0;
  padding: 10px 14px;
  font-size: 0.9rem;
  border-radius: ${({ theme }) => theme.raios.md};
  background: ${({ $tipo, theme }) => ($tipo === "erro" ? theme.cores.perigoFundo : theme.cores.primariaFundo)};
  color: ${({ $tipo, theme }) => ($tipo === "erro" ? theme.cores.sobrePerigoFundo : theme.cores.sobrePrimariaFundo)};
`;

export const Lista = styled.ul`
  position: relative;
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const ItemLista = styled(m.li)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  background: ${({ theme }) => theme.cores.superficie};
  border: 1px solid ${({ theme }) => theme.cores.linha};
  border-radius: ${({ theme }) => theme.raios.lg};
  transition: border-color ${({ theme }) => theme.movimento.cartao};

  &:hover {
    border-color: ${({ theme }) => theme.cores.destaque};
  }
`;

export const Info = styled.div`
  display: grid;
  gap: 2px;
  min-width: 0;
`;

export const Destaque = styled.strong`
  font-weight: 600;
  color: ${({ theme }) => theme.cores.tinta};
`;

export const Suave = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.cores.tintaSuave};
`;

export const Acoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

export const Vazio = styled(m.div)`
  padding: 28px 24px;
  text-align: center;
  color: ${({ theme }) => theme.cores.tintaSuave};
  background: ${({ theme }) => theme.cores.superficieSuave};
  border: 1.5px dashed ${({ theme }) => theme.cores.destaque};
  border-radius: ${({ theme }) => theme.raios.lg};

  a {
    font-weight: 600;
    color: ${({ theme }) => theme.cores.primariaHover};
  }
`;

export const TextoVazio = styled.p`
  margin: 0;
`;

export const AcoesVazio = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;
`;

/** Linha com os filtros à esquerda e ações da lista (ex.: excluir cancelados) à direita. */
export const BarraLista = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
`;

export const Filtros = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const BotaoAba = styled(m.button).attrs({ whileTap: { scale: 0.97 } })<{ $ativa: boolean }>`
  position: relative;
  min-height: 36px;
  padding: 0 16px;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  border-radius: ${({ theme }) => theme.raios.pilula};
  border: 1px solid ${({ $ativa, theme }) => ($ativa ? theme.cores.primaria : theme.cores.linha)};
  background: ${({ $ativa, theme }) => ($ativa ? "transparent" : theme.cores.superficie)};
  color: ${({ $ativa, theme }) => ($ativa ? "#fff" : theme.cores.tintaSuave)};
  transition:
    background-color ${({ theme }) => theme.movimento.estado},
    border-color ${({ theme }) => theme.movimento.estado},
    color ${({ theme }) => theme.movimento.estado};

  &:hover {
    background: ${({ $ativa, theme }) => ($ativa ? "transparent" : theme.cores.superficieSuave)};
  }

  @media (pointer: coarse) {
    min-height: 44px;
  }
`;

/** Fundo do filtro ativo: desliza de uma aba para outra (layoutId compartilhado). */
const FundoAba = styled(m.span)`
  position: absolute;
  inset: -1px;
  z-index: 0;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ theme }) => theme.cores.primaria};
`;

const RotuloAba = styled.span`
  position: relative;
  z-index: 1;
`;

interface AbaProps {
  ativa: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function Aba({ ativa, onClick, children }: AbaProps) {
  return (
    <BotaoAba type="button" $ativa={ativa} aria-pressed={ativa} onClick={onClick}>
      {ativa && <FundoAba layoutId="filtro-ativo" transition={TRANSICAO.cartao} />}
      <RotuloAba>{children}</RotuloAba>
    </BotaoAba>
  );
}

/** Pedido de confirmação antes de uma ação destrutiva em massa. */
export const Confirmacao = styled(m.div)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding: 14px 20px;
  background: ${({ theme }) => theme.cores.perigoFundo};
  border: 1px solid ${({ theme }) => theme.cores.destaque};
  border-radius: ${({ theme }) => theme.raios.lg};
`;

export const TextoConfirmacao = styled.p`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 500;
  color: ${({ theme }) => theme.cores.sobrePerigoFundo};
`;

const ROTULOS_STATUS: Record<StatusAgendamento, string> = {
  pendente: "Pendente",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

const StyledSelo = styled.span<{ $status: StatusAgendamento }>`
  padding: 3px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: ${({ theme }) => theme.raios.pilula};
  background: ${({ $status, theme }) =>
    $status === "pendente"
      ? theme.cores.primariaFundo
      : $status === "concluido"
        ? theme.cores.sucessoFundo
        : theme.cores.superficieSuave};
  color: ${({ $status, theme }) =>
    $status === "pendente"
      ? theme.cores.sobrePrimariaFundo
      : $status === "concluido"
        ? theme.cores.sucesso
        : theme.cores.tintaSuave};
`;

export function Selo({ status }: { status: StatusAgendamento }) {
  return <StyledSelo $status={status}>{ROTULOS_STATUS[status]}</StyledSelo>;
}

export const CampoCheck = styled.label`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-weight: 600;
  cursor: pointer;

  input {
    width: 20px;
    height: 20px;
    accent-color: ${({ theme }) => theme.cores.primaria};
  }
`;
