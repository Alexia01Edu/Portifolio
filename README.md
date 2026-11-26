# Portfólio da Alexia — estilo mangá

Projeto inicial em React + Vite + TypeScript, com posições aproximadas ao esboço enviado.

## Como executar

1. Instale Node.js (versão LTS).
2. Abra a pasta do projeto no VS Code.
3. No terminal, execute:

```bash
npm install
npm run dev
```

4. Abra o endereço local mostrado pelo Vite.

Para gerar a versão de produção: `npm run build`.

## Publicar no GitHub Pages

O deploy é feito automaticamente pelo GitHub Actions quando há um push na branch `main`.

1. No GitHub, abra o repositório e acesse **Settings > Pages**.
2. Em **Build and deployment > Source**, selecione **GitHub Actions**.
3. Envie as alterações para a branch `main`:

```bash
git add .
git commit -m "Configura publicação no GitHub Pages"
git push origin main
```

4. Acompanhe a execução em **Actions**. Quando terminar, o site estará em `https://alexia01edu.github.io/Portifolio/`.

Para testar a versão de produção localmente, execute `npm run build` e depois `npm run preview`.

## Onde colocar suas imagens

Consulte `public/images/README.md`. Os espaços já estão posicionados e mostram o nome esperado do arquivo. Basta substituir/adicionar a imagem com o mesmo nome.

## Personalizações necessárias

Edite `src/data.ts` para alterar descrições, tecnologias, vídeos e projetos.
Edite `src/App.tsx` para preencher:
- Nome do curso técnico e datas;
- Links do GitHub e LinkedIn;
- Endereço de e-mail;
- ID dos vídeos do YouTube.

O link do currículo espera o arquivo `public/curriculo.pdf`.

## Observações

- O layout é responsivo e reorganiza os quadrinhos em telas menores.
- As explicações das tecnologias aparecem no hover e também ao focar o quadrinho pelo teclado.
- Os vídeos estão preparados como miniaturas; preencha os IDs em `src/data.ts` e ajuste o link conforme desejar.
- O posicionamento foi configurado como ponto de partida com base no esboço/thumbnail do Figma. Faça pequenos ajustes depois de inserir suas imagens reais.
