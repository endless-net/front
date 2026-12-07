# EndlessNet public site

## Аналитика использования

Все HTML-страницы подключают `/metrika.js` со счётчиком Яндекс Метрики
`114766600`; сбор включён только на `endlessnet.ru`. Цель `site_open_admin`
фиксирует переход по ссылке на `https://admin.endlessnet.ru` без передачи
содержимого ссылки. Вебвизор выключен. Проверка включена в `node --test`.

This repository owns the public marketing and documentation site source,
runtime configuration contract checks and GitHub Pages deployment.

- Static site source is stored at the repository root.
- `runtime-config.json` is the deployment configuration source.
- `config.js` is the compatibility adapter loaded by the current static pages.
- `contracts/` contains the pinned runtime configuration schema.
- Generated installers under `downloads/` are release artifacts, not backend
  source dependencies.

Run the contract checks with:

```sh
node --test
```
