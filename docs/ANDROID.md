# NailsJacone no Android

O app é 100% client-side (dados no `localStorage`), então um único build estático (`next build` → pasta `out/`)
serve para dois caminhos que se complementam:

| Caminho | Para quê | Como |
|---|---|---|
| **PWA** | Testar no celular em minutos e distribuir por link | Hospede `out/` em HTTPS e use "Adicionar à tela inicial" no Chrome |
| **Capacitor** | Gerar APK/AAB de verdade (Play Store) | `cap sync` copia `out/` para o projeto Android |

## Pré-requisitos (máquina local)

- Node 22 ou superior e pnpm
- Android Studio (o JDK vem junto) com um emulador ou um celular com depuração USB ativada

## 1) Instalar e validar

```bash
pnpm install
pnpm exec tsc --noEmit
pnpm run build        # gera out/
pnpm run preview      # abre o build estático em http://localhost:3000
```

## 2) PWA (instalar pelo Chrome)

1. Publique `out/` em qualquer hospedagem estática com **HTTPS** (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
2. No Chrome do Android, abra o endereço e use o menu ⋮ → **Instalar app** / **Adicionar à tela inicial**.
3. Para testar antes de publicar: conecte o celular por USB, abra `chrome://inspect` no desktop, ative
   *Port forwarding* (`3000` → `localhost:3000`) e abra `http://localhost:3000` no celular. `localhost` conta como
   origem segura, então o service worker funciona; já um IP da rede local (`http://192.168...`) não.

O service worker (`public/sw.js`) só é registrado em produção. Ao alterá-lo, incremente `VERSAO`.

## 3) App nativo com Capacitor

```bash
pnpm run android:add      # uma vez só: cria a pasta android/
pnpm run build:android    # next build + cap sync android (repita a cada mudança no front-end)
pnpm run android:open     # abre o projeto no Android Studio
```

No Android Studio: **Run ▶** no emulador/celular para testar; **Build → Generate Signed Bundle / APK** para gerar
o pacote de instalação. Guarde o keystore com segurança: sem ele não dá para atualizar o app depois.

Ícone do app: o script `scripts/gerar-icones.py` gera um ícone provisório. Para usar um logo seu, troque
`assets/icon-only.png` (1024×1024) e rode `pnpm dlx @capacitor/assets generate --android`.

## Pontos de atenção

- **`appId` permanente:** `br.com.nailsjacone.agenda` (em `capacitor.config.ts`). Não muda depois de publicar.
- **Dados separados:** o PWA e o app nativo têm origens diferentes (o app roda em `https://localhost`), então o
  `localStorage` de um não aparece no outro. Cada instalação guarda os próprios dados.
- **Recarregar uma rota interna no app nativo:** o Capacitor serve caminhos sem extensão com o `index.html` da
  raiz. A navegação pelo menu funciona; se um recarregamento dentro de `/clientes` abrir a Agenda, é esse o motivo.
- **Barra de status:** o app desenha de borda a borda e o CSS usa `env(safe-area-inset-*)`. Confira no aparelho
  se os ícones da barra de status ficam legíveis sobre o cabeçalho branco; se não, avalie o plugin de barra de status.
- **Service worker:** nunca é registrado dentro do app nativo (`RegistrarServiceWorker` checa `Capacitor.isNativePlatform()`).

## Checklist de teste no aparelho

- [ ] Cabeçalho e rodapé não ficam sob a barra de status nem sob a barra de gestos
- [ ] Botões, abas e links têm toque confortável (≥ 44px)
- [ ] Toasts aparecem acima da barra de gestos e somem com deslize
- [ ] Criar, concluir, excluir e excluir cancelados funcionam e mostram o toast certo
- [ ] Os dados continuam depois de fechar e reabrir o app
- [ ] Com "remover animações" ativo no Android, o app só faz fade, sem deslocamento
