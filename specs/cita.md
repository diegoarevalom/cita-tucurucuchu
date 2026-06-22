# Spec: App de Invitación a Cita

## Objetivo

Mini app web para invitar a una persona especial a una cita romántica. Permite que ella decida si acepta, elija día, horario y plato, y reciba una confirmación con mensaje emotivo. Construida con Vite + React + TypeScript.

---

## Paleta de colores

| Rol             | Color           |
|-----------------|-----------------|
| Fondo principal | Negro `#0a0a0a` |
| Acento primario | Rojo burdeo `#6b0f1a` |
| Acento secundario | Morado oscuro `#2d1b69` |
| Texto principal | Blanco/crema `#f5f0eb` |
| Texto secundario | Gris claro `#a89f9f` |

---

## Requisitos

### Vista 1 — ¿Quieres tener una cita conmigo?

- Muestra un título romántico invitando a la cita.
- Dos botones: **"Sí"** y **"No"**.
- Si presiona **"Sí"**: navega a Vista 2.
- Si presiona **"No"**: muestra la imagen `src/assets/triste.png` en la misma pantalla (el resto del contenido puede ocultarse o permanecer). No navega a ningún lado.

### Vista 2 — Elige el día y la hora

- **Calendario**: selector de fecha (mes actual hacia adelante). Solo fechas futuras seleccionables.
- **Listado de horarios**: desde las 12:00 hasta las 20:00, cada hora (9 opciones en total: 12:00, 13:00, 14:00, 15:00, 16:00, 17:00, 18:00, 19:00, 20:00), distribuidos en **4 columnas**.
- Debe haber exactamente **un día seleccionado** y **un horario seleccionado** para poder continuar.
- Botón **"Siguiente"**: habilitado solo cuando hay día y hora seleccionados. Navega a Vista 3.

### Vista 3 — Elige qué comeremos

- Listado de platos disponibles (uno seleccionable a la vez):
  - Hamburguesas
  - Pizza
  - Sushi
  - Pastas
  - Manjar
  - Completos
- Botón **"Confirmar cita"**: habilitado solo cuando hay un plato seleccionado. Navega a Vista 4.

### Vista 4 — Confirmación

- **Título grande**: `NOOO YAAA!!`
- **Resumen de la cita**:
  - Día seleccionado (formato legible, ej: "Sábado 5 de julio")
  - Hora seleccionada (ej: "19:00")
  - Plato elegido (ej: "Sushi")
- **Mensaje inferior**: `nos vemos mi monita ❤️`
- No hay botón de siguiente; es la pantalla final.

---

## Casos borde

- **Botón "No"**: al mostrar la imagen triste, el botón "No" no desaparece (permite que vuelva a intentar presionar "Sí").
- **Vista 2 sin selección completa**: el botón "Siguiente" permanece deshabilitado y no navega.
- **Vista 3 sin selección**: el botón "Confirmar" permanece deshabilitado.
- **Fechas pasadas**: el calendario no permite seleccionar días anteriores a hoy.
- **Navegación hacia atrás**: no se requiere botón de volver; el flujo es lineal hacia adelante.
- **Estado global**: los datos seleccionados (día, hora, plato) deben persistir mientras el usuario avanza entre vistas (estado en React, no en localStorage).

---

## Definición de terminado

La implementación está completa cuando:

1. La Vista 1 muestra la imagen `triste.png` al presionar "No" y navega a Vista 2 al presionar "Sí".
2. El calendario de Vista 2 solo permite fechas desde hoy en adelante.
3. Los horarios se muestran en 4 columnas, del 12:00 al 20:00.
4. El botón "Siguiente" de Vista 2 está deshabilitado sin día+hora seleccionados.
5. Vista 3 muestra los 6 platos y el botón "Confirmar" solo se activa con uno seleccionado.
6. Vista 4 muestra el título "NOOO YAAA!!", el resumen con día/hora/plato y el mensaje "nos vemos mi monita ❤️".
7. La paleta de colores (negro, rojo burdeo, morado oscuro) es coherente en todas las vistas.
8. La app corre sin errores con `npm run dev`.
