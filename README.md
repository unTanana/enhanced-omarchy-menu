# Enhanced Omarchy Menu

An [Omarchy](https://omarchy.org/) menu plugin fork with Alfred-style extras:

- web search through the default browser and its configured search engine
- inline calculator results; Enter copies the result
- home-directory file search with `f <query>`; Enter opens the file and Shift+Enter opens its folder

## Install

```bash
omarchy plugin add https://github.com/unTanana/enhanced-omarchy-menu.git --enable
```

File search uses `fd`, which is included with Omarchy.

## Test

```bash
node calculator.test.js
./search-web --self-test
omarchy plugin validate .
```

Forked from Omarchy's built-in `omarchy.menu` plugin.
