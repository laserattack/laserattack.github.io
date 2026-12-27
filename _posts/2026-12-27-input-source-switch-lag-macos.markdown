---
layout: post
title: фризы при переключении раскладки на macOS
categories: [it, macos]
---

На macOS 15.8.5 возникали кратковременные подвисания при переключении
языка через Globe/Fn.

## Как нашёл причину

Проверил процессор, память и диск:

```sh
top -l 3 -s 2 -n 25 -o cpu -stats pid,command,cpu,mem,threads,state,time
memory_pressure
sysctl vm.swapusage
iostat -w 2 -c 3
df -h /
```

Перегрузки процессора, критического давления на память и высокой
нагрузки на диск не обнаружено.

Проверил связь переключений раскладки с таймаутами WindowServer:

```sh
/usr/bin/log show --last boot --style compact --info \
  --predicate 'process == "WindowServer" AND (eventMessage CONTAINS "Globe key" OR eventMessage CONTAINS "timed out fence")'
```

Таймауты повторялись после переключения раскладки. Затем изучил
события системного индикатора возле курсора:

```sh
/usr/bin/log show --last 1h --style compact --info \
  --predicate 'process == "CursorUIViewService"'
```

Сопоставление времени показало: после скрытия индикатора возникали
ошибки `timed out fence`. В самой службе также встречалась ошибка
`inputMode should not be nil`.

Снял короткий профиль службы:

```sh
sample 723 2 10 -file /dev/stdout
```

`723` — PID процесса `CursorUIViewService` на момент диагностики;
после перезагрузки он меняется.

Профиль показал ожидание согласования окна через ViewBridge:
`NSViewServiceMarshalSemaphore wait`.

Главным подозреваемым стал системный индикатор раскладки.

## Что помогло

Отключил всплывающий индикатор:

```sh
defaults write kCFPreferencesAnyApplication TSMLanguageIndicatorEnabled -int 0
```

После отключения фризов не стало. В проверенных переключениях новые
таймауты не появлялись. После перезагрузки проблема не воспроизвелась.

Проверил сохранение настройки:

```sh
defaults read kCFPreferencesAnyApplication TSMLanguageIndicatorEnabled
```

Результат — `0`: индикатор отключён. Язык по-прежнему отображается в
строке меню.

Результат подтверждает гипотезу о проблеме индикатора, хотя точная
внутренняя ошибка macOS не установлена.

## Как вернуть индикатор

```sh
defaults delete kCFPreferencesAnyApplication TSMLanguageIndicatorEnabled
```

Затем перезагрузить устройство.
