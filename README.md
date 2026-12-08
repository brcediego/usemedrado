# USEMEDRADO — Loja Virtual (versão publicável)

Loja virtual completa em arquivos estáticos (HTML, CSS e JavaScript puro, sem build).
Funciona em qualquer hospedagem estática: GitHub Pages, Vercel ou Netlify.

> **Atenção:** esta é uma versão demonstrativa. Os produtos, preços e contas são
> exemplos editáveis. O pagamento é **simulado** e os dados ficam salvos apenas
> no navegador do visitante (localStorage). Para vendas reais, veja
> "O que ainda falta para vender de verdade" no final.

## O que tem na loja

- **Home:** banner editorial com foto lifestyle, seções editoriais (o essencial, monte o look, calçados em destaque), destaques, ofertas, mais vendidos, novidades e benefícios.
- **Catálogo:** busca, filtros por categoria, faixa de preço, ordenação
  (popularidade, preço, novidades) e disponibilidade, com página de cada produto.
- **Carrinho:** adicionar/remover, alterar quantidade, subtotal, cupons
  (`BEMVINDO10` = 10% OFF, `MEDRADO50` = 50% OFF) e frete simulado por CEP.
  Frete grátis acima de R$ 299,00 (após descontos).
- **Checkout:** endereço e pagamento via Pix, cartão (até 10x) ou boleto —
  simulado, com número de pedido e baixa de estoque.
- **Área do cliente:** criar conta, entrar, ver pedidos com status, gerenciar
  dados e endereços. Conta demo: `cliente@usemedrado.com.br` / `cliente123`.
- **Painel administrativo:** visão geral (faturamento e pedidos), CRUD de
  produtos (criar, editar e excluir com confirmação), categorias, cupons,
  pedidos e clientes. Login admin: `admin@usemedrado.com.br` / `admin123`.
  O cadastro de produto aceita **upload de imagem do dispositivo**
  (JPG, PNG ou WebP, até 5 MB) ou uma imagem pronta da lista.
- **Políticas (CDC e LGPD):** Termos de Uso, Privacidade, Trocas e Devoluções
  (7 dias de arrependimento), Entrega, Pagamento e Cookies, além de Ajuda e
  Sobre. Os campos de dados reais da loja (CNPJ, endereço, telefone, e-mail)
  estão marcados como `[a preencher pelo proprietário]` — preencha antes de
  publicar para clientes reais.
- **Tema:** claro/escuro automático com seletor no cabeçalho. Layout
  responsivo, mobile-first.

## Arquivos

```
usemedrado-site/
├── index.html   # Estrutura da loja (cabeçalho, conteúdo, rodapé)
├── styles.css   # Todo o visual (preto, branco e cinza)
├── app.js       # Lógica: catálogo, carrinho, checkout, contas, admin, políticas
└── README.md    # Este arquivo
```

## 1. Publicar no GitHub Pages (grátis)

1. Crie uma conta no GitHub (https://github.com), se ainda não tiver.
2. Crie um repositório novo:
   - Clique em **+** → **New repository**.
   - Nome: `usemedrado` (ou outro de sua preferência).
   - Marque **Public**.
   - Clique em **Create repository**.
3. Envie estes arquivos:
   - Na página do repositório, clique em **Add file** → **Upload files**.
   - Arraste `index.html`, `styles.css`, `app.js` e `README.md`.
   - Clique em **Commit changes**.
4. Ative o GitHub Pages:
   - Vá em **Settings** → **Pages** (no menu lateral).
   - Em **Build and deployment → Source**, escolha **Deploy from a branch**.
   - Em **Branch**, escolha `main` e a pasta `/ (root)`. Salve.
5. Aguarde 1 a 2 minutos. Sua loja estará em:
   `https://SEU-USUARIO.github.io/usemedrado/`

> Para atualizar a loja depois, suba novamente os arquivos alterados no
> repositório (Add file → Upload files) que o site atualiza sozinho.

## 2. Publicar na Vercel (grátis)

1. Crie uma conta em https://vercel.com (pode entrar com o GitHub).
2. Clique em **Add New…** → **Project**.
3. Importe o repositório `usemedrado` do GitHub.
4. Não precisa mudar nenhuma configuração (o projeto não tem build).
   Clique em **Deploy**.
5. Sua loja estará em `https://usemedrado.vercel.app` (o endereço pode
   ser personalizado nas configurações do projeto).

## 3. Publicar na Netlify (grátis)

1. Crie uma conta em https://netlify.com (pode entrar com o GitHub).
2. Arraste a pasta `usemedrado-site` para a área **Drag & drop your site
   output folder here** na página inicial, ou importe o repositório
   GitHub em **Add new site → Import an existing project**.
3. Sua loja estará em `https://usemedrado.netlify.app` (personalizável
   em **Site settings → Site details**).

## 4. Testar no seu computador (sem publicar)

- Opção mais simples: clique duas vezes em `index.html` para abrir no
  navegador. Quase tudo funciona assim.
- Opção recomendada (evita bloqueios de arquivo local): com Python
  instalado, rode na pasta do projeto:
  ```
  python3 -m http.server 8000
  ```
  e abra `http://localhost:8000` no navegador.

## 5. Personalizar a loja

- **Produtos e preços:** entre como admin (`admin@usemedrado.com.br` /
  `admin123`) → aba **Produtos** → **Novo produto** ou **Editar**.
  Também dá para editar a lista inicial em `app.js`, na constante
  `DEMO_PRODUCTS`.
- **Cupons:** aba **Cupons** no painel administrativo.
- **Dados da loja:** preencha os campos `[a preencher pelo proprietário]`
  em `app.js` (constante `OWNER`) e no rodapé do `index.html`.
- **Cores e fontes:** edite as variáveis em `styles.css` (`:root`).

## O que ainda falta para vender de verdade

1. **Pagamento real:** conectar um gateway (Mercado Pago, PagSeguro,
   Stripe ou similar) no lugar do checkout simulado.
2. **Banco de dados e pedidos no servidor:** hoje pedidos, clientes e
   estoque ficam só no navegador de cada visitante. Para vendas reais é
   preciso um back-end (ou uma plataforma de e-commerce) que centralize
   esses dados.
3. **Domínio próprio:** registrar um domínio (ex.: `usemedrado.com.br`)
   e apontá-lo para a hospedagem.
4. **Dados da empresa:** CNPJ, endereço, telefone e e-mail reais nas
   políticas e no rodapé, conforme o CDC.
5. **Frete real:** integrar a cotação dos Correios/transportadora no
   lugar da tabela simulada por CEP.
6. **E-mails transacionais:** confirmação de pedido, rastreio e
   recuperação de senha.

## Licença de uso

Uso livre para o proprietário da marca USEMEDRADO. Os produtos exibidos
são exemplos demonstrativos — substitua-os pelos produtos reais antes de
vender.
