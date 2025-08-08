# Gestor de Trades

Este proyecto implementa una aplicación web para gestionar trades de futuros en tiempo real.  Permite dar de alta operaciones con su entrada, stop y riesgo máximo en dólares, calcula automáticamente el número de contratos, objetivos y beneficios para salidas parciales y runners, y conserva un histórico persistente en el navegador.  El objetivo es replicar la lógica existente en una hoja de cálculo sin sacrificar velocidad ni usabilidad.

## Estructura del proyecto

El proyecto está construido con [Vite](https://vitejs.dev/), [React](https://react.dev/) y [TypeScript](https://www.typescriptlang.org/).  Se utiliza [Tailwind CSS](https://tailwindcss.com/) para los estilos, [Zustand](https://github.com/pmndrs/zustand) para el estado global con persistencia en `localStorage`, y [dayjs](https://day.js.org/) para el manejo de fechas.  La lógica de negocio está aislada en funciones puras en `src/lib/calcs.ts` y el modelo de datos se define en `src/types/Trade.ts`.

```
trade-app/
├── index.html              Punto de entrada HTML
├── src/
│   ├── App.tsx             Componente raíz
│   ├── components/         Componentes UI (formulario, tabla, resumen)
│   ├── lib/calcs.ts        Funciones de cálculo
│   ├── store/useTradeStore.ts  Estado global con persistencia
│   ├── types/Trade.ts      Tipado de los datos
│   └── index.css           Importa Tailwind
├── tailwind.config.js      Configuración Tailwind
├── postcss.config.js       Configuración PostCSS
├── package.json            Dependencias y scripts
└── README.md               Esta documentación
```

## Instalación y ejecución

Para arrancar la aplicación en modo de desarrollo:

```bash
cd trade-app
npm install         # instala las dependencias
npm run dev         # levanta el servidor de desarrollo en http://localhost:5173
```

Para generar una versión de producción:

```bash
npm run build
```

## Uso

Al abrir la aplicación podrás:

1. **Registrar un trade**: completa los campos de Fecha/Hora (se autocompleta con la hora local), Instrumento (MNQ, NQ, MES, ES), Entrada, Stop, Riesgo máx. USD y Notas.  Puedes presionar **Enter** para agregar rápidamente el trade.  Los datos numéricos deben ser mayores que cero.
2. **Visualizar el histórico**: cada operación aparece en la tabla con todas las métricas derivadas (contratos máximos, pérdidas si toca el stop, tamaño del parcial, runner, etc.).  Las celdas se colorean según el semáforo de riesgo:
   - **Rojo**: la pérdida total supera el riesgo máximo (y se permiten contratos).
   - **Verde**: la pérdida total es menor o igual al riesgo máximo (con contratos).
   - **Amarillo**: no se pueden abrir contratos porque el riesgo por contrato excede el riesgo máximo.
3. **Editar notas**: las notas son editables en línea; cualquier cambio se guarda automáticamente en el almacenamiento local.
4. **Eliminar operaciones**: haz clic en “Eliminar” para borrar una fila.
5. **Exportar**: utiliza los botones *Exportar CSV* y *Exportar XLSX* para descargar el histórico.
6. **Atajos**: `Enter` agrega el trade y `Ctrl+S` evita el diálogo de guardado del navegador; no es necesario guardado manual porque la app persiste automáticamente.

## Configuración de parámetros

Dos constantes controlan la lógica de cálculo y pueden modificarse en el archivo `src/lib/calcs.ts`:

| Constante                 | Ubicación            | Descripción                                                                                           | Valor por defecto |
|---------------------------|----------------------|-------------------------------------------------------------------------------------------------------|------------------|
| `PARTIAL_TARGET_USD`      | `src/lib/calcs.ts`   | Cantidad en dólares que se busca ganar en la salida parcial.  Se utiliza para calcular los puntos necesarios para lograr ese beneficio. | `300`            |
| `RUNNER_MULTIPLIER`       | `src/lib/calcs.ts`   | Multiplicador aplicado a la distancia (R) para calcular el objetivo del runner (e.g. 2R).             | `2`              |

Modifica estos valores y reconstruye la aplicación (`npm run dev` o `npm run build`) para adaptarlos a tus necesidades.

## Pruebas rápidas

Para comprobar que los cálculos coinciden con tu hoja de Excel, puedes introducir los siguientes valores en el formulario y verificar los resultados:

- **MNQ 23210/23150 con riesgo 500** → Distancia 60 pts, Riesgo/contrato 120 USD, Contratos máx. 4, etc.
- **Cuando `pointsForTarget` > 50** (por ejemplo MNQ 23000/22800 con riesgo 500) se forzará la “Salida total”.
- **Cuando `riskPerContractUsd` > `maxRiskUsd`** no se asignarán contratos y la celda de Pérdida total se mostrará en amarillo.
- Con **distancia 0** (Entrada = Stop) todas las métricas se mantendrán en cero.

Si deseas añadir pruebas unitarias, la función `calculateTrade` en `src/lib/calcs.ts` es completamente pura y se puede invocar en un entorno de test para comparar salidas esperadas con las calculadas.