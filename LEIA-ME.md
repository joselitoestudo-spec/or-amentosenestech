# Orçamentos & OS — Eletricista — como colocar no ar

Este pacote contém o site pronto (`index.html`, `app.jsx`, `manifest.json`, `sw.js`, ícones).
Ele **não precisa de nenhuma instalação nem servidor pago** — só precisa ficar hospedado
num link público com HTTPS.

Os dados (clientes, orçamentos, tabela de preços) ficam salvos **só no aparelho de quem
está usando** (dentro do navegador). Use o botão **Exportar backup**, na aba Ajustes do
app, para guardar uma cópia de segurança de vez em quando.

---

## PASSO 1 — Hospedar no GitHub Pages (grátis)

1. Crie uma conta em **github.com** (se ainda não tiver).
2. Clique em **New repository** → dê um nome, ex: `orcamentos-eletricista` → marque
   **Public** → **Create repository**.
3. Dentro do repositório, clique em **Add file → Upload files**.
4. Arraste **todos os arquivos e pastas deste pacote** (`index.html`, `app.jsx`,
   `manifest.json`, `sw.js`, e a pasta `icons` inteira) → **Commit changes**.
5. Vá em **Settings → Pages** (menu lateral esquerdo).
6. Em "Branch", selecione `main` e a pasta `/ (root)` → **Save**.
7. Espere 1–2 minutos. Vai aparecer um link tipo:
   `https://seu-usuario.github.io/orcamentos-eletricista/`
8. Abra esse link no celular ou PC — o sistema deve carregar normalmente.

> Alternativas igualmente gratuitas e mais rápidas de configurar: **Netlify** ou
> **Vercel** — nesses, basta arrastar a pasta inteira do pacote no site deles e o link
> já sai pronto, sem precisar criar repositório.

---

## PASSO 2 — Instalar como app (sem precisar de APK)

Isso já funciona assim que o link estiver no ar, sem passo extra:

- **No Android (Chrome):** abra o link → toque nos três pontinhos → **"Instalar app"**
  ou **"Adicionar à tela inicial"**.
- **No PC (Chrome/Edge):** abra o link → clique no ícone de instalação que aparece do
  lado direito da barra de endereço → **Instalar**.

Isso já dá um ícone próprio, abre em janela separada e funciona offline depois da
primeira vez. Pra muita gente, isso já é suficiente e nem precisa do passo 3.

---

## PASSO 3 — Gerar o APK de verdade (opcional)

1. Acesse **pwabuilder.com**.
2. Cole o link do seu site (do Passo 1) → **Start**.
3. Espere ele analisar o site (confere o ícone, nome, funcionamento offline).
4. Clique em **Package for stores** → escolha **Android**.
5. Deixe as opções padrão (ou ajuste o nome do pacote se quiser) → **Generate**.
6. Baixe o arquivo `.zip` → dentro dele tem o `.apk` pronto pra instalar.
7. Transfira o `.apk` pro celular e instale (o Android pode pedir pra liberar
   "instalar de fontes desconhecidas" — é normal, é só liberar).

---

## Dúvidas comuns

**Preciso pagar alguma coisa?**
Não — GitHub Pages, Netlify, Vercel e PWABuilder são gratuitos para esse uso.

**Se eu atualizar o app depois, preciso gerar outro APK?**
Não, na maioria dos casos. Como o APK só "abre" o site hospedado, basta subir os
arquivos novos no GitHub Pages/Netlify que o app já reflete a mudança sozinho. Só
precisaria gerar um novo APK se mudar nome, ícone ou configurações do `manifest.json`.

**Os dados sincronizam entre o celular e o PC?**
Não automaticamente. Use **Exportar backup** num aparelho e **Importar backup** no
outro, na aba Ajustes.
