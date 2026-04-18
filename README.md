# The Leviathan

A desktop snake game built with Electron and React, set in an eldritch cosmic horror aesthetic.

## Concept

You are the Leviathan, an ancient incomprehensible entity consuming realms as you grow ever larger. Each realm devoured extends your form. Each wall and your own coils spell your end.

## Features

- **Three map sizes** — Small (20x20), Medium (30x30), Large (40x40)
- **Full colour customisation** — map, grid, Leviathan body, head, and realms
- **Eldritch aesthetic** — atmospheric menus, cosmic dread, Georgian typography
- **Installable** — packaged as a Windows executable

## Tech Stack

- [Electron](https://www.electronjs.org/) — desktop shell
- [React](https://react.dev/) — UI framework
- [Vite](https://vitejs.dev/) — build tool

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm

### Install and run

```bash
git clone https://github.com/AdrianAdrovic-sudo/TheLeviathan.git
cd TheLeviathan
npm install
npm run start
```

### Build installer

```bash
npm run package
```

The installer will be output to the `release` folder.

## Controls

| Key | Action |
|-----|--------|
| WASD or Arrow Keys | Move the Leviathan |
| ESC | Pause / Resume |

## License

MIT
