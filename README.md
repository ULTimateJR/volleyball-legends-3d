# 🏐 Volleyball Arcade Legends 3D

Juego de voleibol arcade en 3D (navegador) inspirado en **Volleyball Legends** de Roblox.
Todo el juego está en un solo `index.html` (HTML + CSS + JavaScript) y usa [Three.js](https://threejs.org/) r159, incluido en `vendor/three.min.js` para que funcione sin internet.

## ▶️ Cómo jugar

Abre `index.html` en el navegador o sírvelo con cualquier servidor estático:

```bash
python3 -m http.server 8765
# abre http://127.0.0.1:8765/index.html
```

## 🎮 Controles

| Tecla | Acción |
| --- | --- |
| `W A S D` / Flechas | Mover por la cancha |
| `Espacio` | Saltar (doble salto con el estilo Ultra Secreto) |
| `J` / Clic izquierdo | Recepción / Voleo: eleva el balón en arco alto hacia la red |
| `K` / Clic derecho | Remate / Spike: en el aire golpea en picada hacia la cancha rival |
| `L` / `E` | Bloqueo: salto defensivo en la red con muro de colisión ancho |
| `Shift` | Dash / deslizamiento rápido con estela (tiene recarga) |

- La **dirección del remate** es hacia el cursor del ratón cuando está dentro de la cancha rival (mira 3D en el suelo); si no, hacia donde te mueves.
- **Círculo de caída del balón** (como el *Ball Drop Indicator* de Volleyball Legends): marca en el suelo el punto donde caerá el balón; **verde** si cae dentro de la cancha y **rojo** si cae fuera.
- El clic derecho sobre el lienzo no abre el menú contextual.
- Primer jugador en llegar a **10 puntos** gana el set. El saque es automático tras cada punto.

## ✨ Estilos y ruleta (Spins)

| Rareza | Estilo | Efecto |
| --- | --- | --- |
| Común (55%) | Novato | Estadísticas base equilibradas |
| Raro (28%) | Saltarín | +25% de altura de salto |
| Legendario (13%) | Cañón | Remates 35% más rápidos con estela de fuego 3D |
| Ultra Secreto (4%) | Dios del Aire | Doble salto + remate ultrarrápido con rayos y cámara lenta (hitstop) |

- **Pity**: el Ultra Secreto está garantizado en el giro 15 sin conseguirlo. El contador se reinicia al obtenerlo.
- Cada punto anotado da 1 boleto de ruleta; ganar el set da 3 boletos extra. El botón **Giro Gratis** no gasta boletos.
- La colección, el estilo equipado, los boletos y el Pity se guardan en `localStorage`.

## 🧱 Estructura

- `index.html` — juego completo, comentado por secciones (escenario, física, IA, estilos, ruleta, UI, cámara y bucle principal).
- `vendor/three.min.js` — Three.js r159 (carga local; si falta, se usa un CDN como respaldo).
- `deploy/` — Worker mínimo para publicar la web como sitio estático.
