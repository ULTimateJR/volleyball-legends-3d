# 🏐 Volleyball Arcade Legends 3D

Juego de voleibol arcade en 3D (navegador) inspirado en **Volleyball Legends** de Roblox.
Todo el juego está en un solo `index.html` (HTML + CSS + JavaScript) y usa [Three.js](https://threejs.org/) r159, incluido en `vendor/three.min.js` para que funcione sin internet.

## ▶️ Cómo jugar

Abre `index.html` en el navegador o sírvelo con cualquier servidor estático:

```bash
python3 -m http.server 8765
# abre http://127.0.0.1:8765/index.html
```

## 🎮 Controles (como Volleyball Legends)

| Tecla / botón | En el suelo | En el aire / saque |
| --- | --- | --- |
| `W A S D` / Flechas | Mover por la cancha | Mover (también durante el lanzamiento del saque) |
| `Espacio` | Saltar (doble salto con el estilo Ultra Secreto) | — |
| **Clic izquierdo** / `J` / `K` | Voleo (bump) en arco alto hacia la red · con 3er toque: balón de envío por encima de la red | **Remate** (spike) en picada · en el saque: golpea la pelota |
| `Q` | Colocación (set): arco muy alto junto a la red | **Bloqueo** (arms up) |
| `C` / `Ctrl` | Palomita (dive): deslizamiento rápido con voleo automático si el balón pasa cerca | — |
| `F` | **Habilidad**: cuando la barra `HABILIDAD` está llena (5 toques), activa 5 s de remates y saques más fuertes | — |
| `Shift` | **Shift Lock** (igual que en Roblox): el cursor del ratón queda atrapado en el centro de la ventana (bloqueo del puntero del navegador: no puede salir de la ventana ni tocar los bordes) y oculto (solo se ve la mirilla del centro); si el navegador pide un clic para atraparlo, el aviso lo indica y el siguiente clic o tecla lo atrapa. El ratón gira la cámara sin botones y la cámara no se mueve sola, va detrás y sobre el hombro derecho, el personaje mira hacia donde mira la cámara (con `S` se da la vuelta y corre hacia la cámara) y WASD es relativo a ella; la rueda del ratón acerca hasta primera persona o aleja para ver toda la cancha. Pulsa `Shift` otra vez (o `Esc`) para salir. También hay un botón redondo `🔒` abajo a la derecha | — |

- **Girar al personaje para direccionar**: con la mira del ratón (o la mirilla del Shift Lock) sobre la cancha rival, el personaje se voltea hacia ese punto; el remate y el saque salen hacia allí.
- **Decoración estilo Volleyball Legends**: banner naranja grande `VOLLEYBALL LEGENDS`, carteles de neón (`SPINS`, `TRAINING`, `SHOP`, `STYLES`, `LOCKER`, `ARENA 3D`), balones sueltos junto a las gradas y menú con los colores de VL (Jugar verde, Ruleta morada, Giros gratis dorado).
| `L` / `E` / clic derecho | Salto de bloqueo rápido (salta y bloquea de una vez) | — |

- **Saque en dos clics** (igual que Volleyball Legends): 1er clic inicia la barra de potencia (verde → amarillo → naranja → morado), 2º clic fija la potencia y lanza el balón al aire. Después **salta (Espacio) y haz clic** para rematar el saque, o deja caer el balón y haz clic en el suelo para volear. Si el balón cae sin golpear, es **falta de saque**. El bot saca solo.
- **Máximo 3 toques por equipo**: el 4º toque es falta y el rival anota. Los pips de `Toques` del HUD muestran los toques usados (○○○ → ●●●).
- El bloqueo cuenta como un toque y reinicia la posesión del equipo que recibe.
- La **dirección del remate y del saque** es hacia el cursor del ratón cuando está dentro de la cancha rival (mira 3D en el suelo); si no, hacia donde te mueves.
- **Círculo de caída del balón** (como el *Ball Drop Indicator* de Volleyball Legends): marca en el suelo el punto donde caerá el balón; **verde** si cae dentro de la cancha y **rojo** si cae fuera.
- El clic derecho sobre el lienzo no abre el menú contextual.
- **Rendimiento (anti-lag)**: resolución de render con tope 1.5x que baja sola si la máquina va lenta, sombras PCF de 1024 px, partículas que no se recalculan cuando no hay ninguna activa y HUD que solo se actualiza cuando cambia un valor.
- Partido **a 25 puntos con 2 de ventaja** (24-24 se juega hasta sacar 2 de diferencia). El que anota, saca.

## ✨ Estilos y ruleta (Spins)

| Rareza | Estilo | Efecto |
| --- | --- | --- |
| Común (55%) | Novato | Estadísticas base equilibradas |
| Raro (28%) | Saltarín | +25% de altura de salto |
| Legendario (13%) | Cañón | Remates 35% más rápidos con estela de fuego 3D |
| Ultra Secreto (4%) | Dios del Aire | Doble salto + remate ultrarrápido con rayos y cámara lenta (hitstop) |

- **Pity**: el Ultra Secreto está garantizado en el giro 15 sin conseguirlo. El contador se reinicia al obtenerlo.
- Cada punto anotado da 1 boleto de ruleta; ganar el partido da 3 boletos extra. El botón **Giro Gratis** no gasta boletos.
- La colección, el estilo equipado, los boletos y el Pity se guardan en `localStorage`.

## 🧱 Estructura

- `index.html` — juego completo, comentado por secciones (escenario, física, IA, estilos, ruleta, UI, cámara y bucle principal).
- `vendor/three.min.js` — Three.js r159 (carga local; si falta, se usa un CDN como respaldo).
- `deploy/` — Worker mínimo para publicar la web como sitio estático.
