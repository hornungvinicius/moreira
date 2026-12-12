# Clínica Moreira · site

Site institucional da Clínica Moreira Odontologia & Estética (Ipiranga, PR). HTML, CSS e JavaScript puros, sem build: abra `index.html` ou publique a pasta em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Hostinger).

## O que editar antes de publicar

| O quê | Onde |
|---|---|
| Número do WhatsApp e mensagem pronta | `assets/js/main.js`, constantes `WHATSAPP` e `MENSAGEM` |
| Número exibido no contato e no schema | `index.html`, procure por `98815-0530` |
| CRO do responsável técnico (exigido pelo CFO) | `index.html`, rodapé, `[número]` |
| Endereço completo e horário | `index.html`, seção `#contato` |

## Estrutura

```
index.html
assets/css/style.css   tokens da marca no :root (cores e fontes da IDV)
assets/js/main.js      WhatsApp, menu, carrossel em leque, animação da órbita
assets/brand/          logos em SVG (vindos do Drive) e favicon
assets/img/            fotos da equipe e imagem de compartilhamento (og.jpg)
```

## Fotos

A única foto disponível é a da Dra. Renata e do Dr. Bruno, recortada do carrossel de estreia. Quando houver ensaio da clínica (recepção, consultório, bancada), troque `assets/img/equipe.*`, `bruno.webp` e `renata.webp` mantendo os nomes.
