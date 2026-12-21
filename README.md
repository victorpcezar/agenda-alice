# Agenda (app genérico de agendamentos)

Next.js (App Router) + TypeScript estrito + styled-components. Dados salvos no `localStorage`.

## Rodar

    pnpm install
    pnpm run dev

## Testes automatizados

Execute `pnpm test` para validar datas e horas, impedir agendamentos no passado, conferir limites de conflito e testar recorrências. A suíte usa o executor nativo do Node e requer Node 22.6 ou superior.

## Adaptar para outro negócio

Edite **apenas `config/app.ts`**:

- `nomeNegocio` e `descricao`: título do cabeçalho e da aba do navegador.
- `rotulos`: nomes exibidos para cliente e serviço (ex.: "Paciente", "Procedimento").
- `servicosIniciais`: serviços de exemplo criados na primeira abertura.
- `permitirSobreposicao`: `false` para um único profissional (bloqueia horários conflitantes).
- `prefixoStorage`: mude para cada novo negócio, para não misturar dados no mesmo navegador.

Cores e raios ficam em `styles/foundation/theme.ts`.

## Estrutura

    app/                       páginas: / (agenda), /clientes, /servicos
    components/layout/         navegação e cabeçalho
    components/agenda/         filtros, busca, formulário e itens de agenda
    components/feedback/       confirmação e notificações
    components/providers/      providers de estado visual e styled-components
    components/pwa/            integração com service worker
    config/app.ts              configuração do negócio
    context/                   AgendaProvider (estado e regras) e useLocalStorage (persistência segura para SSR)
    lib/                       tipos (tipos.ts), formatação, validação (guards) e utilitários
    styles/components/         estilos dos componentes, sempre em arquivos separados
    styles/foundation/         tema, tipagem do tema e estilos globais
    styles/primitives/         elementos visuais compartilhados
    styles/pages/              estilos específicos de páginas
    styles/animations/         tokens de movimento

## Horários fixos (recorrência)

Ao marcar "Horário fixo (repetir)", o app cria uma série de agendamentos independentes
(semanal, quinzenal ou mensal, de 4 a 24 atendimentos). Cada um pode ser concluído ou
cancelado sozinho; "Cancelar daqui em diante" cancela o atual e os próximos pendentes da série.
Datas que conflitam com outro agendamento pendente são puladas e listadas no aviso.
Mensal mantém o dia do mês (31/01 vira 28/02 em fevereiro). A lógica de datas está em `lib/recorrencia.ts`.

## Dados e relatórios

A tela `/dados` resume os atendimentos concluídos e os valores pendentes do mês, além de exportar e restaurar um backup JSON. Para transferir os dados, exporte o arquivo e restaure-o no outro aparelho. Alterações em outra aba do mesmo navegador são sincronizadas automaticamente; não há sincronização automática entre aparelhos.

Serviços novos incluem duração em minutos (5 a 480), usada para bloquear conflitos de agenda. Serviços antigos sem duração mantêm o padrão configurado.
