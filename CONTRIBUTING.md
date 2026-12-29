# Contributing

Bug reports and ideas are welcome in [issues](https://github.com/jgdesdeani/nuklo-ui/issues). For a new component, open an issue before you write the code.

## Set up

```bash
npm install
npm run dev
```

## Add or change a component

Each component has its own folder in `src/registry/free`, by level:

- **Atoms** use no other component from this library.
- **Molecules** combine two or more atoms.
- **Organisms** are complete sections.

A folder has the component, `index.ts`, a `.meta.ts` with its name and dependencies, and a `.docs.ts` with its documentation. Add the last two to `src/registry/catalog.ts` and `src/registry/docs.ts`, and the component to the table in `README.md`.

- Use the tokens in `src/styles/tokens.css`. Do not write colors, radii or shadows by hand.
- It must work with the keyboard, in light and dark mode, on a 375 px screen and with reduced motion.
- TypeScript is strict. Do not use `any`.
- Write your own code. Do not copy it from other libraries.

## Before you open a pull request

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

`npm run build` also updates `public/r`. Commit those files with your change.
