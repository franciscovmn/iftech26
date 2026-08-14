# Apresentação do minicurso

Arquivos:

- `IFTech_2026_O_Novo_Desenvolvedor.html`: versão principal, autocontida e navegável no Safari ou Chrome.
- `IFTech_2026_O_Novo_Desenvolvedor.pdf`: versão pronta para abrir no Pré-Visualização, compartilhar ou apresentar.
- `IFTech_2026_O_Novo_Desenvolvedor.pptx`: apresentação editável com 30 slides e notas do apresentador.
- `preview-capa.png`: prévia renderizada da capa.
- `build_slides.js`: fonte usada para gerar o PowerPoint.

## Apresentar no Mac

Abra o arquivo `.html` no Safari ou Chrome. Os principais atalhos são:

- `→`, espaço ou Page Down: avançar;
- `←` ou Page Up: voltar;
- `F`: tela cheia;
- `O`: visão geral dos slides;
- `N`: notas do apresentador;
- `P`: imprimir ou gerar outro PDF;
- `?`: exibir todos os atalhos.

O HTML não depende de internet, extensões ou programas adicionais. O PDF abre diretamente no app Pré-Visualização do macOS.

## Pontos para completar

Antes do evento, substituir os espaços reservados por:

- captura do workflow da Adzuna;
- captura do assistente IFTech;
- QR code do repositório;
- contatos dos ministrantes;
- fotografias dos ministrantes, caso desejado.

## Gerar novamente

Instale a dependência e execute:

```bash
npm install pptxgenjs
node build_slides.js IFTech_2026_O_Novo_Desenvolvedor.pptx
```

A apresentação usa `Avenir Next` e `Menlo`. Em computadores sem essas fontes, o PowerPoint pode substituí-las por fontes equivalentes.
