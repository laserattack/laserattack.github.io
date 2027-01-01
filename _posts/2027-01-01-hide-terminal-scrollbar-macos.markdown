---
layout: post
title: Как убрать полосу прокрутки в стандартном терминале macos
categories: [it, macos]
---

```bash
defaults write com.apple.Terminal AppleShowScrollBars -string WhenScrolling
```

вернуть обратно:

```bash
defaults delete com.apple.Terminal AppleShowScrollBars
```
