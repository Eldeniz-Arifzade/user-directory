# User Directory

A modular JavaScript User Directory app that fetches users and posts from JSONPlaceholder, caches responses in `localStorage`, and supports live search, favorites, and sorting by name or city.

**Live demo:** https://eldeniz-arifzade.github.io/user-directory/

## Run locally

    npm install
    npm start

## Scripts

- `npm start` — start local server (`npx serve .`)
- `npm test` — run unit tests (`node --test`)
- `npm run lint` — check code quality with ESLint
- `npm run format` — format code with Prettier
- `npm run format:check` — verify formatting

## Reflection

**Which SDLC phase was the hardest for you, and why?**

The **Design** phase was the hardest because deciding how to split responsibilities across `api.js`, `posts.js`, `storage.js`, `filter.js`, `ui.js`, and `main.js` before writing code takes careful planning. Keeping pure logic (`filterUsers` and `sortUsers`) completely separate from DOM and `localStorage` code required extra upfront thought, but once the module contracts were clean, writing unit tests, adding sorting on a feature branch, and running CI checks became much simpler and less error-prone.
