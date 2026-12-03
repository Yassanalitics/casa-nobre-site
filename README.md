# Casa Nobre — Colchões & Estofados

Site institucional e comercial da loja **Casa Nobre Colchões & Estofados**.

Desenvolvido com **React + Vite**, focado em simplicidade, elegância e facilidade de manutenção. O cliente navega pelo catálogo, adiciona produtos ao carrinho e finaliza o pedido diretamente pelo **WhatsApp**.

---

## 📁 Estrutura do projeto

```
casa-nobre-site/
├── public/
│   ├── images/
│   │   ├── logo-casa-nobre.png      ← Logo oficial
│   │   ├── banners/                 ← Banners da home
│   │   ├── produtos/                ← Fotos dos produtos
│   │   └── categorias/              ← Imagens das categorias
│   └── favicon.svg
│
├── src/
│   ├── components/                  ← Componentes reutilizáveis
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CartItem.jsx
│   │   └── WhatsAppButton.jsx
│   │
│   ├── pages/                       ← Páginas do site
│   │   ├── Home.jsx
│   │   ├── Catalogo.jsx
│   │   └── Carrinho.jsx
│   │
│   ├── catalogo/                    ← Dados dos produtos
│   │   ├── produtos.js              ← Cadastro de produtos (edite aqui!)
│   │   └── categorias.js
│   │
│   ├── context/
│   │   └── CartContext.jsx          ← Estado global do carrinho
│   │
│   ├── data/
│   │   └── loja.js                  ← Dados da loja (endereço, WhatsApp...)
│   │
│   ├── styles/                      ← CSS organizado por área
│   │   ├── global.css
│   │   ├── header.css
│   │   ├── home.css
│   │   ├── catalogo.css
│   │   ├── carrinho.css
│   │   └── components.css
│   │
│   ├── utils/
│   │   └── whatsapp.js              ← Geração do link do WhatsApp
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Como executar o projeto localmente

1. **Instale as dependências** (na pasta do projeto):

```bash
npm install
```

2. **Inicie o servidor de desenvolvimento**:

```bash
npm run dev
```

3. Abra o endereço que aparecer no terminal (geralmente `http://localhost:5173`).

4. Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos finais ficam na pasta `dist/`.

---

## ✏️ Como personalizar a loja

### 1. Dados da loja (endereço, telefone, WhatsApp)

Edite o arquivo:

```
src/data/loja.js
```

Altere os campos marcados com `// <-- ALTERE AQUI`.

**Importante sobre o WhatsApp:**  
O campo `whatsapp` deve conter **somente números**, com código do país e DDD.  
Exemplo para São Paulo: `5511999999999`

### 2. Adicionar ou editar produtos

Edite o arquivo:

```
src/catalogo/produtos.js
```

Cada produto é um objeto com:

- `id` — número único
- `nome` — nome do produto
- `descricao` — texto resumido
- `preco` — número (use ponto para centavos: `1299.90`)
- `categoria` — deve bater com as categorias existentes
- `imagem` — caminho a partir de `/images/produtos/...`
- `destaque` — `true` para aparecer na Home

**Exemplo de novo produto:**

```js
{
  id: 7,
  nome: "Novo Produto",
  descricao: "Descrição aqui.",
  preco: 999.90,
  categoria: "Colchões",
  imagem: "/images/produtos/meu-produto.jpg",
  destaque: false,
}
```

### 3. Trocar as imagens

1. Coloque as fotos reais dentro de:
   - `public/images/produtos/` → fotos dos produtos
   - `public/images/banners/` → banner da home
   - `public/images/categorias/` → imagens das categorias
2. Atualize o caminho no arquivo correspondente (`produtos.js`, etc.).

**Dica:** Prefira nomes sem acentos e espaços (ex: `colchao-casal.jpg`).

A logo oficial já está em:

```
public/images/logo-casa-nobre.png
```

### 4. Categorias

Edite `src/catalogo/categorias.js` se quiser adicionar ou remover categorias.

---

## 🛒 Como funciona o carrinho

- O estado do carrinho é gerenciado pelo **React Context** (`CartContext.jsx`).
- Os itens ficam salvos no **localStorage**, então o carrinho não some ao atualizar a página.
- Na página do Carrinho o cliente pode alterar quantidades, remover itens e finalizar.

### Finalização pelo WhatsApp

Ao clicar em **Finalizar pedido pelo WhatsApp**, o site gera automaticamente uma mensagem com:

- Nome de cada produto
- Quantidade
- Preço unitário e subtotal
- Valor total do pedido

O link abre o WhatsApp Web / App em uma nova aba.

A lógica está em `src/utils/whatsapp.js`.

---

## 🎨 Identidade visual

- **Azul-marinho principal:** `#061E49`
- **Branco:** `#FFFFFF`
- Tipografia elegante (Georgia para títulos + system-ui para textos)
- Layout limpo, responsivo e sofisticado

---

## 📱 Responsividade

O site funciona bem em:

- Computadores
- Tablets
- Celulares (menu hamburger no mobile)

---

## 🌐 Publicar o site

### GitHub Pages

1. Faça o build:

```bash
npm run build
```

2. A pasta `dist/` contém os arquivos estáticos.

3. No `vite.config.js` você pode definir a base se o repositório não for a raiz:

```js
export default defineConfig({
  plugins: [react()],
  base: '/nome-do-repositorio/',   // se necessário
})
```

4. Publique a pasta `dist/` no GitHub Pages (ou use a action `peaceiris/actions-gh-pages`).

### Outras hospedagens estáticas

Qualquer serviço que sirva arquivos estáticos funciona:

- Netlify
- Vercel
- Cloudflare Pages
- Firebase Hosting

Basta fazer o deploy da pasta `dist/`.

---

## 📝 Observações importantes

- Os produtos e dados da loja atuais são **exemplos**. Substitua pelos dados reais.
- Não há backend nem pagamento online — o fluxo termina no WhatsApp, onde o vendedor finaliza a venda.
- O código foi escrito de forma clara, com comentários e nomes em português, para facilitar o aprendizado.

---

**Casa Nobre Colchões & Estofados**  
Conforto, elegância e qualidade para o seu lar.


## Personalizar a notificação do carrinho

A notificação de produto adicionado está nestes arquivos:

- `src/components/Toast.jsx`: conteúdo da notificação, texto, botão "Ver carrinho" e comportamento.
- `src/components/Toast.css`: cores, tamanho, posição, borda, sombra e animação.
- `src/context/CartContext.jsx`: registra o nome do produto quando ele é adicionado.
- `src/App.jsx`: exibe a notificação globalmente nas páginas.

No `Toast.css`, procure os comentários `PERSONALIZE AQUI` e `AJUSTES PARA CELULAR`.
O tempo de exibição é de 3,5 segundos e pode ser alterado em `Toast.jsx`, no valor `3500`
(tempo em milissegundos).
