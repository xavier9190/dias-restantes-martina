# Contagem da Martina 💖

PWA mobile-first de contagem regressiva para o nascimento da **Martina**, com tema automático Dia/Noite, animações suaves dos mascotes, suporte offline via Service Worker (`injectManifest`) e notificações Web Push agendadas na Vercel.

---

## ✨ Funcionalidades

- **Contador em tempo real (`America/Recife`)**: exibe os dias em destaque e as horas logo abaixo; alterna automaticamente para **"HOJE DAREMOS OI A NOVA INTEGRANTE"** durante todo o dia **14/12/2026** e para **"Martina chegou! 💖"** com confetes após a data.
- **Tema automático Dia / Noite**: entre **06:00 e 17:59** mostra o domo azul com sol e nuvens; entre **18:00 e 05:59** mostra o domo noturno com lua crescente, constelações e estrelas piscando, alternando automaticamente conforme o horário do dispositivo.
- **PWA instalável & Offline**: usa `vite-plugin-pwa` com estratégia `injectManifest`, fontes locais (`@fontsource/fredoka`) e precache dos mascotes e ícones.
- **Widget para Android e iPhone (`/widget`)**: tela de configuração com detecção automática de aparelho (iOS/Android), preview quadrado (`2×2`) e retangular (`4×2`) com todo o tema e os 3 mascotes menores, além dos endpoints `/api/widget` (JSON) e `/api/widget-image` (PNG em tempo real).
- **Modal de instalação guiado**: detecta Android/Chrome (`beforeinstallprompt`) e iOS/Safari (passo a passo para *Adicionar à Tela de Início*).
- **Notificações Web Push**:
  - Todo dia às **12:00 BRT** (`15:00 UTC`): *"Faltam X dias e Y horas para a Martina chegar 💖"* (ou *"Faltam só Y horas!"* quando `days === 0`).
  - No dia **14/12 às 06:00 BRT** (`09:00 UTC`): *"HOJE DAREMOS OI A NOVA INTEGRANTE 🎉"*. No dia 14 a notificação do meio-dia não é enviada; depois do dia 14, nenhum envio é feito.

---

## 🚀 Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Copiar o arquivo de variáveis de ambiente
cp .env.example .env.local

# 3. Rodar o frontend em modo desenvolvimento
npm run dev

# 4. Rodar os testes unitários (Vitest)
npm test

# 5. Gerar o build de produção + Service Worker
npm run build
```

> **Dica:** para testar as rotas serverless (`/api/*`) junto com o frontend localmente, utilize a CLI da Vercel (`npx vercel dev`), que lê automaticamente o `.env.local`.

---

## 🔑 Como gerar chaves VAPID

Execute no terminal:

```bash
npx web-push generate-vapid-keys
```

Copie a chave pública para **`VITE_VAPID_PUBLIC_KEY`** e **`VAPID_PUBLIC_KEY`**, e a chave privada para **`VAPID_PRIVATE_KEY`**. Defina também **`VAPID_SUBJECT`** no formato `mailto:seu-email@exemplo.com`.

---

## 🗄️ Como configurar o Upstash Redis

1. Crie uma conta gratuita em [upstash.com](https://upstash.com) e crie um banco **Redis** (região próxima ao seu deploy na Vercel, ex.: São Paulo ou US East).
2. Na aba **REST API** do banco criado, copie:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
3. As inscrições de push ficam armazenadas no hash `martina:subscriptions`, usando o hash SHA-256 do `endpoint` como chave. Endpoints expirados (`404` ou `410`) são removidos automaticamente durante o envio.

---

## ☁️ Deploy na Vercel & Vercel Cron

1. Importe o repositório no painel da [Vercel](https://vercel.com) (framework preset: **Vite**).
2. Cadastre todas as variáveis de ambiente (para Production e Preview, se desejar):
   - `VITE_TARGET_DATE` (ex.: `2026-12-14T00:00:00-03:00`)
   - `TARGET_DATE` (ex.: `2026-12-14T00:00:00-03:00`)
   - `VITE_VAPID_PUBLIC_KEY`
   - `VAPID_PUBLIC_KEY`
   - `VAPID_PRIVATE_KEY`
   - `VAPID_SUBJECT` (`mailto:seu-email@exemplo.com`)
   - `CRON_SECRET` (string aleatória forte; gere com `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
3. O arquivo [`vercel.json`](./vercel.json) já registra os dois crons em UTC:
   - `0 15 * * *` → `/api/cron/notify?mode=daily` (**12:00 BRT**)
   - `0 9 14 12 *` → `/api/cron/notify?mode=today` (**06:00 BRT do dia 14/12**)
4. A Vercel envia automaticamente o header `Authorization: Bearer <CRON_SECRET>` quando `CRON_SECRET` está definido nas variáveis do projeto.

### ⏰ Observação importante sobre horário exato no plano gratuito da Vercel

No plano gratuito (**Hobby**) da Vercel, os **Vercel Crons** podem sofrer atraso de até cerca de **1 hora** na execução (por exemplo, o cron das 12:00 BRT pode disparar entre 12:00 e 12:59).

Se você quiser **horário exato**, use um agendador externo gratuito como o [cron-job.org](https://cron-job.org):
1. Crie dois jobs HTTP `GET`:
   - **Diário (12:00 America/Recife):** `https://martina-baby.vercel.app/api/cron/notify?mode=daily`
   - **Dia 14/12 (06:00 America/Recife):** `https://martina-baby.vercel.app/api/cron/notify?mode=today`
2. Em **Advanced → Headers**, adicione:
   - Key: `Authorization`
   - Value: `Bearer <SEU_CRON_SECRET>`
3. *(Opcional)* Se optar apenas pelo agendador externo, você pode remover o bloco `crons` do `vercel.json` para evitar disparos duplicados no mesmo dia.

---

## 🤖 CI/CD automático (GitHub Actions → `martina-baby.vercel.app`)

O workflow [`.github/workflows/deploy-vercel.yml`](./.github/workflows/deploy-vercel.yml) roda automaticamente a cada push na branch `main`:

1. Executa `npm run typecheck`, `npm test` e `npm run build`.
2. Faz o build de produção na Vercel e atualiza automaticamente o alias **`https://martina-baby.vercel.app`**.

Para ativar o deploy automático no GitHub, cadastre **3 Secrets** em **Settings → Secrets and variables → Actions** do repositório:
- `VERCEL_TOKEN`: token gerado em **Vercel → Account Settings → Tokens**.
- `VERCEL_ORG_ID`: ID da conta/time na Vercel (obtido em `vercel link` → `.vercel/project.json` ou nas configurações do time).
- `VERCEL_PROJECT_ID`: ID do projeto na Vercel (em **Project Settings → General** ou `.vercel/project.json`).
- Garanta também que o domínio **`martina-baby.vercel.app`** esteja associado ao projeto em **Vercel → Project Settings → Domains**.

---

## 📅 Como alterar a `TARGET_DATE`

Atualize **ambas** as variáveis de ambiente (cliente e servidor) com o formato ISO-8601 com fuso `-03:00`:

```env
VITE_TARGET_DATE=2026-12-14T00:00:00-03:00
TARGET_DATE=2026-12-14T00:00:00-03:00
```

> Como `VITE_TARGET_DATE` é embutida no bundle durante o build do Vite, faça um novo deploy (ou `npm run build`) após alterá-la.

---

## 🧪 Como testar notificações push localmente

1. Preencha `.env.local` com as chaves VAPID, Upstash Redis e `CRON_SECRET`.
2. Inicie o projeto com a Vercel CLI (ou faça um deploy de Preview):
   ```bash
   npx vercel dev
   ```
3. Abra o app no navegador em `http://localhost:3000`, clique em **Ativar avisos** (ou no sininho no canto superior esquerdo) e aceite a permissão.
4. Dispare manualmente o endpoint de notificação via `curl`:
   ```bash
   curl -i -H "Authorization: Bearer SEU_CRON_SECRET" \
     "http://localhost:3000/api/cron/notify?mode=daily"
   ```
5. Para testar a notificação do dia 14/12, ajuste temporariamente `TARGET_DATE` no `.env.local` para a data de hoje e chame `?mode=today`.
