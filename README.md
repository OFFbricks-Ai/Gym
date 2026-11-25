# Registo do ginásio

App para registar as idas ao ginásio: máquinas (com foto e grupos musculares), séries com repetições e peso, notas, gráficos por máquina e por grupo muscular, e o resumo de cada treino.

Powered by Off Bricks.

## Ficheiros

| Ficheiro | Para que serve |
|---|---|
| `index.html` | A app completa |
| `manifest.webmanifest` | Nome, cores e ícones, para poder instalar a app |
| `sw.js` | Faz a app funcionar sem rede |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Ícones da app |

## Publicar no GitHub Pages

1. Na conta OFFbricks-Ai, cria um repositório novo (por exemplo `OFFbricks-gym`), público.
2. Carrega todos os ficheiros desta pasta para a raiz do repositório (Add file → Upload files).
3. Em Settings → Pages, escolhe "Deploy from a branch", branch `main`, pasta `/ (root)`, e guarda.
4. Passado um ou dois minutos, a app fica em `https://offbricks-ai.github.io/OFFbricks-gym/`.

## Instalar no telemóvel ou no iPad

- **Chrome (Android ou computador):** abre o endereço e toca em "Instalar a app", ou no menu ⋮ → Instalar app.
- **iPhone ou iPad (Safari):** abre o endereço, toca em Partilhar → Adicionar ao ecrã principal.

## Onde ficam os dados

Os treinos e as fotos ficam guardados no próprio aparelho e não vão para lado nenhum. Cada aparelho tem o seu registo. Usa "Descarregar cópia" de vez em quando para teres uma cópia de segurança, e "Repor cópia" para passares os dados para outro aparelho.

## Atualizar a app

1. Substitui o `index.html` no repositório pelo novo.
2. Com rede, a app compara a versão e mostra no rodapé "Há uma versão nova (Vx.x)" com o botão Atualizar.
