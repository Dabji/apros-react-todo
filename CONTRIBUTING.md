# 🤝 Cómo contribuir / Contributing

---

# 🇪🇸 Español

Gracias por tu interés. **APROS To-Do** nació como prueba técnica y ya está terminado, pero son bienvenidas las correcciones, las mejoras de documentación y las preguntas.

## Antes de empezar

- Para un error o una idea, abre un [issue](https://github.com/Dabji/apros-react-todo/issues/new/choose).
- Una vulnerabilidad **no** va en un issue: sigue la [política de seguridad](SECURITY.md).
- Al participar aceptas el [código de conducta](CODE_OF_CONDUCT.md).

## Flujo de trabajo

1. Haz un _fork_ y crea una rama desde `develop`: `feat/…`, `fix/…` o `docs/…`.
2. Escribe los commits con [Conventional Commits](https://www.conventionalcommits.org/es/).
3. Comprueba el cambio con `npm run lint`, `npm run build` y `npm test`. La primera vez, instala los navegadores con `npx playwright install chromium webkit`.
4. Abre el Pull Request hacia `develop`, no hacia `main`. Lo que llega a `main` se publica.

## Reglas del código

- El estado y `localStorage` viven en `src/hooks/useTodos.js`. Los componentes reciben valores y avisan de cambios.
- No modifiques el arreglo de tareas: devuelve siempre uno nuevo.
- Un botón que solo muestra un icono necesita `aria-label`.
- Si algo desaparece de la pantalla, decide a dónde va el foco del teclado.

---

---

# 🇺🇸 English

Thanks for your interest. **APROS To-Do** started as a technical test and is finished, but fixes, documentation improvements and questions are welcome.

1. Open an [issue](https://github.com/Dabji/apros-react-todo/issues/new/choose) for bugs and ideas. Report vulnerabilities through the [security policy](SECURITY.md) instead.
2. Fork the repository and branch from `develop`: `feat/…`, `fix/…`, `docs/…`.
3. Use [Conventional Commits](https://www.conventionalcommits.org/).
4. Run `npm run lint`, `npm run build` and `npm test`. The first time, install the browsers with `npx playwright install chromium webkit`.
5. Open the pull request against `develop`. Whatever reaches `main` is published.

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).
