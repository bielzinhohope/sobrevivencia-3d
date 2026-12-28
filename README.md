# Sobrevivência Selvagem — app instalável (PWA)

Jogo de sobrevivência em mundo aberto (antes Sobrevivência 3D; link e
repositório mantidos), instalável no Android e no PC,
funcionando sem internet depois da primeira abertura.

**Link fixo:** https://bielzinhohope.github.io/sobrevivencia-3d/

Versão publicada: **v50**

## Como instalar
- **Android (Chrome):** abrir o link → menu ⋮ → **Instalar app** (ou o botão "📲 Instalar app" no jogo).
- **PC (Chrome/Edge):** abrir o link → ícone de instalar na barra de endereço (ou menu → **Instalar Sobrevivência Selvagem**).

## Atualização
Ao abrir com internet, se houver versão nova, aparece **"Atualização disponível"**
com o botão **Atualizar**. Progresso, recorde, gráficos e som são mantidos.

## Publicar uma versão nova (mesmo link)
1. Atualizar o jogo em `app/src/main/assets/` no projeto.
2. Rodar `python3 tools/build-pwa.py vNN` (subir o número da versão).
3. Enviar os arquivos de texto de `pwa/` para este repositório (branch `main`),
   sem `index.html`, `three.min.js`, `capa.webp` e os ícones `.png` crus:
   eles vão em `.b64`/`.gz.b64` (em partes) e o workflow monta o site.
4. O GitHub Actions publica no GitHub Pages automaticamente no mesmo link.
