# English for Everyone

![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-deployed-blue)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

**English for Everyone** es un sitio educativo en español para aprender inglés desde nivel principiante hasta intermedio. El proyecto convierte notas Markdown con sintaxis de Obsidian en una web rápida, navegable y publicada con GitHub Pages.

## Sitio publicado

- [Abrir English for Everyone](https://juangarcesco.github.io/mi-web-obsidian)
- [Repositorio en GitHub](https://github.com/juangarcesco/mi-web-obsidian)

## Qué incluye

- Lecciones organizadas por niveles y módulos.
- Contenido escrito en Markdown compatible con Obsidian.
- Navegación con enlaces internos, mapa de enlaces y búsqueda.
- Vista clara en modo claro y oscuro.
- Índice, tablas de contenido, gráficos, citas y bloques enriquecidos.
- Compilación estática optimizada para GitHub Pages.

## Tecnologías

| Tecnología                          | Uso                                    |
| ----------------------------------- | -------------------------------------- |
| [Quartz](https://quartz.jzhao.xyz/) | Generador de sitios estáticos          |
| Node.js y npm                       | Entorno de desarrollo y automatización |
| TypeScript                          | Implementación y pruebas del generador |
| Markdown / Obsidian                 | Fuente del contenido educativo         |
| GitHub Actions                      | Integración continua y despliegue      |
| GitHub Pages                        | Publicación del sitio                  |

## Estructura del proyecto

```text
.
├── content/                 # Contenido publicado en Markdown
│   ├── index.md             # Página principal y índice de niveles
│   └── LECCIONES/           # Lecciones agrupadas por unidad
├── quartz/                  # Motor y componentes de Quartz
├── .github/workflows/       # CI y despliegue automático
├── quartz.config.yaml       # Configuración del sitio
├── quartz.lock.json         # Dependencias de plugins
└── package.json             # Scripts y requisitos del proyecto
```

## Requisitos

- Node.js `>=22.22`
- npm `>=10.9.2`

## Desarrollo local

### 1. Instalar dependencias

```bash
npm ci
npm run install-plugins
```

### 2. Ejecutar el sitio

```bash
npm run dev
```

Quartz abrirá el sitio en modo desarrollo y regenerará la salida cuando cambie el contenido.

## Compilar el sitio

La configuración instala los plugins antes de ejecutar la compilación:

```bash
npm run install-plugins
npx quartz build --bundleInfo -d content
```

Los archivos generados se escriben en el directorio `public/`.

## Comprobaciones

Ejecuta las validaciones locales antes de enviar cambios:

```bash
npm run check
npm test
npx quartz build --bundleInfo -d content
```

- `npm run check`: verifica TypeScript y formato con Prettier.
- `npm test`: ejecuta las pruebas del proyecto.
- `npm run format`: aplica el formato configurado.

## Añadir o modificar lecciones

Las páginas educativas se encuentran dentro de `content/`. Para mantener enlaces y navegación consistentes:

1. Crea o edita archivos `.md` dentro de `content/LECCIONES/`.
2. Usa enlaces wiki entre notas, por ejemplo `[[Nombre de la lección]]`.
3. Mantén títulos descriptivos y enlaces relativos al archivo destino.
4. Usa bloques de Obsidian compatibles con la configuración de Quartz.
5. Ejecuta la validación y la compilación antes de abrir una solicitud de cambios.

La página principal está en `content/index.md` y contiene el índice de niveles y módulos.

## Automatización

- Los cambios y solicitudes de cambios dirigidos a `v5` ejecutan el flujo de integración continua.
- Las actualizaciones de `v5` pueden desplegar automáticamente el sitio con GitHub Pages.
- El despliegue usa Node.js 24 y la salida generada en `public/`.

## Contribuir

1. Crea una rama descriptiva desde la rama de trabajo correspondiente.
2. Instala el proyecto y realiza cambios pequeños y verificables.
3. Ejecuta `npm run check`, `npm test` y la compilación.
4. Abre una solicitud de cambios con una descripción clara.

## Licencia

Este proyecto está publicado bajo la licencia [MIT](LICENSE.txt). El código heredado de Quartz conserva el aviso de copyright definido en `LICENSE.txt`.

## Autor

[Juan Garcés](https://github.com/juangarcesco)
