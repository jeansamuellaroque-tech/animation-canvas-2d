# 🎯 Canvas Circles App - Glassmorphism & Physics

Aplicación web interactiva desarrollada con **HTML, CSS y JavaScript**, que permite generar múltiples círculos animados dentro de un canvas con efectos visuales modernos tipo **Glassmorphism** y comportamiento físico realista.

---

## 🚀 Características

✨ Interfaz moderna con **Bootstrap 5**
✨ Diseño visual tipo **Glassmorphism**
✨ Fondo dinámico con transparencia
✨ Generación dinámica de círculos
✨ Control del tamaño del canvas
✨ Selección de efectos de aparición
✨ Animación fluida con `requestAnimationFrame`
✨ Física básica:

* Gravedad
* Rebote
* Fricción (se detienen como pelotas)

---

## 🎮 Funcionalidades

### 🔢 Control de cantidad

Puedes definir cuántos círculos se generan dinámicamente.

### 📐 Tamaño del canvas

Permite modificar:

* Ancho
* Alto

### 🎯 Efectos de aparición

Puedes elegir desde dónde aparecen los círculos:

* ↖️ Esquina superior izquierda
* ↗️ Esquina superior derecha
* ↙️ Esquina inferior izquierda
* ↘️ Esquina inferior derecha
* ⬆️ Desde arriba
* ⬇️ Desde abajo

---

## ⚙️ Tecnologías utilizadas

* HTML5 (Canvas API)
* CSS3 (Glassmorphism, Flexbox)
* JavaScript (ES6+)
* Bootstrap 5

---

## 📂 Estructura del proyecto

```
project/
│
├── index.html
├── README.md
│
└── assets/
    ├── css/
    │   └── styles.css
    │
    ├── js/
    │   └── main.js
    │
    └── img/
        ├── fondo.jpeg
        └── favicon.png
```

---

## 🧠 Cómo funciona

La animación se basa en un loop continuo usando:

```js
requestAnimationFrame()
```

Cada círculo:

1. Se dibuja en el canvas
2. Se actualiza su posición
3. Se aplican fuerzas físicas:

   * gravedad
   * rebote en bordes
   * fricción

---

## ▶️ Cómo ejecutar el proyecto

1. Clona o descarga el repositorio
2. Abre el archivo:

```
index.html
```

3. Usa los controles para interactuar con la aplicación

---

## 🧪 Ejemplo de uso

1. Selecciona:

   * Número de círculos (ej: 10)
   * Tamaño del canvas (ej: 800x500)
   * Tipo de efecto (ej: "Desde arriba")

2. Haz clic en **"Aplicar cambios"**

3. Observa la animación física en tiempo real

---

## 🎨 Diseño UI/UX

El proyecto utiliza **Glassmorphism**, caracterizado por:

* Transparencias
* Blur (desenfoque)
* Bordes suaves
* Sombras sutiles

Esto genera una interfaz moderna y atractiva.

---

## 🔮 Mejoras futuras

* 💥 Colisiones entre círculos (tipo billar)
* 🖱️ Interacción con el mouse
* 🎮 Controles de pausa / reset
* 🌈 Cambio dinámico de colores
* 🔊 Efectos de sonido

---

## 👨‍💻 Autor

**Jean Samuel Laroque**
Proyecto educativo de animación en Canvas

---

## 📄 Licencia

Este proyecto es de uso educativo y libre para modificación.
