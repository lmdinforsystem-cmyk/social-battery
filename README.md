# Social Battery 🔋
Memoria técnica del proyecto: [docs/Memoria.pdf](docs/MemoriaSB.pdf)

Aplicación interactiva que permite medir tu energía social y descubrir recomendaciones de actividades según tu estado de ánimo.

Proyecto individual desarrollado con **React** como práctica de componentes, hooks y almacenamiento local.

## ¿Qué hace?

El usuario indica cómo está su "batería social" (100 %, 75 %, 50 %, 25 % o 0 %) y la aplicación:

- Muestra una **batería** que cambia de tamaño y de color según el nivel.
- Recomienda un **plan** adecuado a ese nivel, con una imagen de su franja.
- Permite pedir **otra recomendación** sin repetir la anterior.
- Permite guardar planes en **Favoritos**.
- Guarda un **Historial** con el nivel elegido cada día.

### Franjas de energía

| Batería | Modo | Ejemplo de plan |
|---|---|---|
| 80-100 % | 🎉 Modo social | Salir de fiesta, conocer gente |
| 60-79 % | 🚀 Modo activo | Ir al cine, hacer una excursión |
| 40-59 % | 🧸 Modo tranquilo | Pasear, tomar un café |
| 20-39 % | 🛋️ Modo relax | Leer, cocinar |
| 0-19 % | ✈️ Modo avión | Descansar, desconectar |

## Tecnologías

- [React](https://react.dev/) con hooks
- [Vite](https://vite.dev/) como herramienta de desarrollo
- [json-server](https://github.com/typicode/json-server) (v0.17.4) como API local
- CSS puro, con diseño *mobile first* y variables CSS
- `localStorage` para guardar los datos del usuario

## Requisitos del proyecto

| Requisito | Cómo se cumple |
|---|---|
| Mínimo 2 hooks | `useState` y `useEffect`, además de dos hooks propios: `useLocalStorage` y `useFetch` |
| Uso de `localStorage` | Se guardan el último nivel (`level`), los favoritos (`favorites`) y el historial (`history`) |
| Mínimo 5 componentes | `Header`, `Footer`, `BatteryMeter`, `BatterySelector`, `RecommendationCard`, `Favorites` y `History` |
| Uso de una API (opcional) | Los planes se piden con `fetch` a una API local creada con json-server (`/plans?range=...`) |

## Instalación y ejecución

Necesitas [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone [URL DEL REPOSITORIO]
cd social-battery
npm install
```

La aplicación necesita **dos terminales** abiertas a la vez:

```bash
# Terminal 1: la aplicación
npm run dev

# Terminal 2: la API con los planes
npm run server
```

Después abre <http://localhost:5173> en el navegador. La API queda en <http://localhost:3001/plans>.

## Estructura del proyecto

```
social-battery/
├── db.json                     # datos de la API (planes por franja)
├── public/
│   └── images/                 # una imagen por franja
└── src/
    ├── components/
    │   ├── BatteryMeter/       # dibuja la batería
    │   ├── BatterySelector/    # botones para elegir el nivel
    │   ├── RecommendationCard/ # plan recomendado
    │   ├── Favorites/          # lista de planes guardados
    │   ├── History/            # registro diario de niveles
    │   ├── Header/             # título y menú de navegación
    │   └── Footer/
    ├── hooks/
    │   ├── useLocalStorage.js  # estado que se guarda en el navegador
    │   └── useFetch.js         # petición a la API con carga y error
    ├── utils/
    │   ├── batteryHelpers.js   # franjas y función getRange
    │   └── dateHelpers.js      # fechas del historial
    ├── App.jsx                 # estado principal y cambio de vista
    ├── App.css
    ├── index.css               # variables de color y estilos globales
    └── main.jsx
```

Cada componente tiene su carpeta con su archivo `.jsx` y su `.css`.

## Cómo funciona

1. `App` guarda el nivel de batería con `useLocalStorage` y lo reparte por props a los componentes.
2. A partir del nivel se calcula la franja (`getRange`), y con ella se piden los planes a la API mediante `useFetch`.
3. `BatterySelector` avisa a `App` cuando se pulsa un nivel, y `App` actualiza el nivel y apunta el día en el historial.
4. Los favoritos y el historial se guardan también en `localStorage`, por lo que se conservan al recargar la página.

## Flujo de trabajo con Git

Se ha trabajado con ramas por funcionalidad (`feat/...`, `style/...`, `refactor/...`) integradas en `develop`, y mensajes de commit siguiendo la convención `tipo: descripción` (`feat`, `fix`, `style`, `refactor`, `chore`).

## Posibles mejoras

- Estadísticas con el nivel medio y el modo más habitual.
- Despliegue de la API para poder publicar la aplicación.
- Más planes por franja y filtros por tipo de actividad.

## Créditos

- Imágenes: pexels.com 
- Desarrollado por: LETICIA MEDINA