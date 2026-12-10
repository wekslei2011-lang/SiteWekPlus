# WekPlus — site institucional

Site estático, responsivo, em português. Não exige instalação, compilação, API ou banco de dados. Todos os elementos visuais são locais (HTML, CSS e SVG), sem fontes ou imagens externas.

## Publicar gratuitamente no GitHub Pages

1. Descompacte `wekplus-site.zip`.
2. Crie um repositório público no GitHub (por exemplo, `wekplus`).
3. Envie **o conteúdo** da pasta descompactada para a raiz do repositório (`index.html`, `style.css`, `script.js`, `assets/`, `.nojekyll`). Não coloque esses arquivos dentro de outra pasta.
4. Abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, a branch `main` e a pasta `/ (root)`. Salve.
5. O GitHub informará o endereço de publicação. Exemplo de formato: `https://SEU-USUARIO.github.io/wekplus/`.

Também é possível abrir `index.html` diretamente no navegador para visualizar o site localmente.

## Conferir antes de publicar

- **WhatsApp:** o número enviado foi `89 99410723` (oito dígitos locais). Foi interpretado como celular brasileiro com o nono dígito: `(89) 99941-0723`, link `5589999410723`. Confirme se está correto. Para mudar, altere `WHATSAPP` em `script.js` e substitua o número nos links `href` em `index.html`.
- **Oferta:** a criação é gratuita; o preço e as condições da hospedagem não foram informados. O site indica que serão apresentados antes da contratação. Confirme as condições sobre domínio e recursos adicionais.
- **Modelos:** os três exemplos são conceituais, não trabalhos realizados para clientes reais. Não há depoimentos ou números de clientes inventados.
- **Identidade:** logotipo tipográfico e símbolo W criados para esta versão. Podem ser trocados em `assets/logo.svg` e `assets/favicon.svg`.
- **GitHub Pages:** serve para hospedar sites estáticos, sujeito às condições do GitHub, inclusive limitações de uso comercial. Verifique as regras aplicáveis ao seu caso; para operação comercial, use um serviço de hospedagem apropriado se necessário.

## Arquivos

- `index.html`: textos e estrutura.
- `style.css`: design, responsividade e transições.
- `script.js`: WhatsApp, menu mobile, animações de entrada e ano do rodapé.
- `assets/`: símbolo e favicon SVG.
