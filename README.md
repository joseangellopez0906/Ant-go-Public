# 🐜 Ant-Go

Un juego de plataformas estilo "runner" desarrollado con React, donde controlas una hormiga que debe esquivar piedras y escarabajos mientras corre por un terreno natural.

Link de Prueba: https://ant-go.vercel.app/

## 🎮 Características

- **Física realista**: Sistema de gravedad y salto con velocidad vertical
- **Múltiples obstáculos**: Piedras de diferentes tamaños y escarabajos voladores
- **Sprites animados**: Gráficos SVG vectoriales con animación por frames
- **Fondo en movimiento**: Parallax scrolling con nubes y terreno
- **Sistema de sonido**: Efectos de audio generados proceduralmente con Web Audio API
- **Guardado de récord**: Persistencia en localStorage
- **Versión móvil**: Controles táctiles optimizados para dispositivos móviles
- **Selección de personaje**: Diferentes colores de hormiga disponibles

## 🚀 Tecnologías Utilizadas

### Stack Principal

- **React 19.2.0** - Framework de UI con Hooks
- **Vite 7.3.1** - Build tool y dev server
- **JavaScript ES6+** - Lenguaje de programación
- **CSS3** - Estilos y animaciones
- **SVG** - Gráficos vectoriales para sprites

### Herramientas de Desarrollo

- **ESLint 9.39.1** - Linting y code quality
- **React Compiler** - Optimización automática de componentes
- **Babel** - Transpilación de código

### APIs Nativas

- **Web Audio API** - Generación de sonidos procedurales
- **localStorage API** - Persistencia de datos
- **requestAnimationFrame** - Game loop optimizado

## 📁 Estructura del Proyecto

```
src/
├── App.jsx              # Componente raíz
├── CharacterSelect.jsx   # Menú de selección de personaje
├── Game.jsx              # Lógica principal del juego
├── Components/
│   ├── Player.jsx        # Componente del jugador (hormiga)
│   ├── Obstacle.jsx     # Componente de obstáculos (piedras/escarabajos)
│   └── Score.jsx         # Componente de puntuación y HUD
├── utils/
│   └── sfx.js            # Utilidades de audio (Web Audio API)
├── Style.css             # Estilos principales
└── main.jsx              # Punto de entrada
```

## 🎯 Metodologías y Patrones

### Arquitectura

- **Component-Based Architecture**: Aplicación dividida en componentes reutilizables
- **Separation of Concerns**: Separación clara entre lógica, presentación y utilidades
- **Factory Pattern**: Función `pickObstacle()` para crear obstáculos dinámicamente

### Game Loop

- **requestAnimationFrame**: Loop principal del juego para animaciones fluidas
- **Delta Time (dt)**: Sistema de física independiente de FPS
- **Ref-based State**: Uso de `useRef` para valores mutables sin re-renders

### Gestión de Estado

- **Local State**: `useState` para estado de UI reactivo
- **Refs**: `useRef` para valores mutables que no requieren re-render
- **Persistencia**: `localStorage` para récord y configuración de audio

### Física del Juego

- **Gravedad**: 2400 px/s²
- **Velocidad de salto**: 880 px/s
- **Colisiones**: Sistema AABB (Axis-Aligned Bounding Box)
- **Spawn dinámico**: Obstáculos generados basados en distancia recorrida

## 🎨 Características Técnicas

### Sistema de Audio

- Sonidos generados proceduralmente (sin archivos externos)
- Control de volumen con `GainNode`
- Activación mediante gestos del usuario (requisito del navegador)

### Sistema de Sprites

- Gráficos SVG vectoriales
- Animación por frames usando props
- ViewBox responsive para escalado

### Responsive Design

- Media queries para diferentes tamaños de pantalla
- Controles táctiles para dispositivos móviles
- Viewport units (`vw`, `vh`) para escalado automático

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <repository-url>
cd Dino_go/Dino_go
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo con HMR
- `npm run build` - Genera el build de producción
- `npm run lint` - Ejecuta ESLint para verificar el código
- `npm run preview` - Preview del build de producción

## 🎮 Controles

### Desktop
- **Espacio** o **↑** - Saltar
- **M** - Mutear/desmutear sonido
- **Enter** - Reiniciar (cuando game over)

### Móvil
- **Tap** en cualquier parte - Saltar
- **Tap** cuando game over - Reiniciar
- Botón "Saltar" - Alternativa táctil

## 🏗️ Optimizaciones Implementadas

- **useMemo**: Para cálculos costosos
- **useRef**: Para evitar re-renders innecesarios
- **requestAnimationFrame**: Para animaciones fluidas a 60fps
- **Componentes pequeños**: Arquitectura modular y reutilizable

## 📊 Características del Juego

### Obstáculos

- **Piedras pequeñas**: 24x28px
- **Piedras grandes**: 32x36px
- **Grupos de piedras**: 44x32px
- **Escarabajos**: 56x40px (elevados, pasan por debajo)

### Sistema de Puntuación

- Puntos basados en distancia recorrida
- Récord personal guardado en localStorage
- Dificultad progresiva (velocidad y spawn rate aumentan)

## 🔧 Configuración

### Variables de Entorno

No se requieren variables de entorno para este proyecto.

### localStorage Keys

- `ant_go_best`: Almacena el récord personal
- `ant_go_muted`: Almacena la preferencia de audio (mute/unmute)

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Desarrollo

### Próximas Mejoras

- [ ] Más tipos de obstáculos
- [ ] Power-ups y habilidades especiales
- [ ] Sistema de logros
- [ ] Leaderboard global
- [ ] Más personajes desbloqueables

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📚 Recursos

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [SVG Documentation](https://developer.mozilla.org/en-US/docs/Web/SVG)

---

**Desarrollado con ❤️ usando React y Vite**
