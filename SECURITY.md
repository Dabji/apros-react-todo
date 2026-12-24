# 🔒 Política de seguridad / Security Policy

---

# 🇪🇸 Español

## Versiones

| Versión              | Estado                                    |
| -------------------- | ----------------------------------------- |
| `main`               | Recibe correcciones, según disponibilidad |
| Versiones anteriores | Sin soporte                               |

**APROS To-Do** es un proyecto terminado. No hay un tiempo de respuesta garantizado.

## Reportar una vulnerabilidad

**No abras un issue público.** Usa el [reporte privado de GitHub](https://github.com/Dabji/apros-react-todo/security/advisories/new) e incluye:

- Qué parte está afectada y en qué commit.
- Los pasos para reproducirlo.
- El impacto que tendría.

Este canal es solo para este repositorio, no para los sitios de APROS.

## Particularidades

- Es un sitio estático: no tiene servidor propio ni cuentas.
- Las tareas se guardan sin cifrar en el `localStorage` del navegador y no salen de él. No escribas ahí contraseñas ni datos sensibles.
- La tipografía Poppins se carga desde Google Fonts, que recibe la petición del navegador.

---

---

# 🇺🇸 English

Only `main` receives fixes, on a best-effort basis: this is a finished project.

**Please do not open a public issue for a vulnerability.** Use GitHub's [private report](https://github.com/Dabji/apros-react-todo/security/advisories/new) with the affected part and commit, the steps to reproduce it and its impact. This channel covers this repository only, not APROS websites.

It is a static site with no backend or accounts. Tasks stay unencrypted in the browser's `localStorage`, so do not store sensitive data there. The Poppins typeface is loaded from Google Fonts.
