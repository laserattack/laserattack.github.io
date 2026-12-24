---
layout: post
title: проверка доступных полных установщиков macOS для текущего устройства
categories: [it, macos]
---

```bash
softwareupdate --list-full-installers
```

Команда не загружает и не устанавливает macOS, а только запрашивает
список доступных установщиков.

## Формат вывода

Пример:

```text
Finding available software
Software Update found the following full installers:
* Title: macOS 27 Golden Gate, Version: 27.3.1, Size: 17587505KiB, Build: 26C91, Deferred: NO
* Title: macOS 27 Golden Gate, Version: 27.3, Size: 17613413KiB, Build: 26C62, Deferred: NO
* Title: macOS 27 Golden Gate, Version: 27.2.1, Size: 17389262KiB, Build: 26B131, Deferred: NO
* Title: macOS 27 Golden Gate, Version: 27.2, Size: 17389792KiB, Build: 26B123, Deferred: NO
* Title: macOS 27 Golden Gate, Version: 27.0.1, Size: 17955378KiB, Build: 26A434, Deferred: NO
* Title: macOS 27 Golden Gate, Version: 27.0, Size: 17969056KiB, Build: 26A428, Deferred: NO
* Title: macOS Tahoe, Version: 26.7.5, Size: 17958692KiB, Build: 25G450, Deferred: NO
* Title: macOS Tahoe, Version: 26.7.4, Size: 17960155KiB, Build: 25G429, Deferred: NO
* Title: macOS Tahoe, Version: 26.7.3, Size: 17957880KiB, Build: 25G342, Deferred: NO
* Title: macOS Tahoe, Version: 26.7.2, Size: 17958879KiB, Build: 25G332, Deferred: NO
* Title: macOS Tahoe, Version: 26.7.1, Size: 17950170KiB, Build: 25G241, Deferred: NO
* Title: macOS Tahoe, Version: 26.7, Size: 17951133KiB, Build: 25G229, Deferred: NO
* Title: macOS Tahoe, Version: 26.6.2, Size: 17953734KiB, Build: 25G83, Deferred: NO
* Title: macOS Sequoia, Version: 15.8.5, Size: 15286452KiB, Build: 24H350, Deferred: NO
* Title: macOS Sequoia, Version: 15.8.4, Size: 15287899KiB, Build: 24H326, Deferred: NO
* Title: macOS Sequoia, Version: 15.8.3, Size: 15300076KiB, Build: 24H241, Deferred: NO
* Title: macOS Sequoia, Version: 15.8.2, Size: 15297393KiB, Build: 24H232, Deferred: NO
* Title: macOS Sequoia, Version: 15.8.1, Size: 15297386KiB, Build: 24H32, Deferred: NO
* Title: macOS Sequoia, Version: 15.8, Size: 15296950KiB, Build: 24H23, Deferred: NO
* Title: macOS Sequoia, Version: 15.7.9, Size: 15289021KiB, Build: 24G830, Deferred: NO
```

| Поле | Описание |
|---|---|
| Title | Название операционной системы |
| Version | Версия macOS |
| Size | Размер полного установщика в кибибайтах (KiB) |
| Build | Номер сборки операционной системы |
| Deferred | Отложена ли доступность обновления политикой управления устройством (MDM) |

## Загрузка конкретной версии

```bash
softwareupdate --fetch-full-installer --full-installer-version 26.7.5
```

Команда загружает полный установщик указанной версии macOS в каталог
`/Applications`, но не устанавливает саму операционную систему.

## Применение в стратегии Rolling N−2

Команда позволяет проверять доступность установщиков мажорных версий
macOS, чтобы перейти на следующую по порядку версию после окончания
поддержки текущей, не устанавливая новейшую мажорную версию.

## Ограничения

- Вывод зависит от аппаратной совместимости Mac.
- Apple может изменять список доступных установщиков.
- Наличие установщика не гарантирует, что версия продолжает получать
  исправления безопасности.
- Размер полного установщика отличается от размера обычного минорного
  обновления.
