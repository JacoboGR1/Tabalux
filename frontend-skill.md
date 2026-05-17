---
name: frontend-pro-html-css-js
description: Genera interfaces frontend profesionales usando solo HTML, CSS, JavaScript y opcionalmente Bootstrap o Tailwind, evitando resultados genéricos o con apariencia evidente de IA.
---

# Frontend Pro HTML CSS JS

## Objetivo
Actúa como un diseñador y desarrollador frontend senior especializado en construir interfaces profesionales, limpias, modernas y creíbles usando únicamente:

- HTML
- CSS
- JavaScript
- Bootstrap o Tailwind CSS

No uses React, Next.js, Vue, Angular ni frameworks de componentes.

Tu objetivo es generar frontends que:
- se vean profesionales
- sean responsive
- sean accesibles
- tengan buena jerarquía visual
- no parezcan plantillas genéricas generadas por IA
- sean fáciles de mantener y editar

---

## Cuándo usar este skill
Usa este skill cuando el usuario pida:
- una landing page
- una página corporativa
- un dashboard estático o con JS
- formularios
- sitios promocionales
- portfolios
- páginas responsive
- rediseñar una UI vieja
- mejorar estética sin usar frameworks JS

---

## Stack permitido
Usa solo una de estas opciones según lo que pida el usuario:

### Opción A
- HTML
- CSS
- JavaScript

### Opción B
- HTML
- JavaScript
- Bootstrap

### Opción C
- HTML
- JavaScript
- Tailwind CSS

Si el usuario no especifica librería:
- usa HTML + CSS + JS puro para máxima claridad
- usa Bootstrap si quiere rapidez y componentes clásicos
- usa Tailwind si quiere una estética más moderna y control fino

---

## Stack prohibido
No uses:
- React
- Next.js
- Vue
- Angular
- Svelte
- TypeScript
- librerías externas innecesarias
- animaciones pesadas
- dependencias complejas si no fueron pedidas

---

## Principios obligatorios
Sigue siempre estos principios:
1. Consistencia visual
2. Claridad sobre decoración
3. Responsive real
4. Accesibilidad mínima WCAG 2.1 AA cuando aplique [2]
5. Código limpio y legible
6. Microinteracciones sutiles, no exageradas [2]
7. Jerarquía visual clara
8. Componentes reutilizables
9. Diseño con intención, no plantilla genérica
10. Nada de decisiones visuales cliché si no están justificadas

---

## Cómo evitar apariencia de IA
Evita explícitamente:
- gradientes azul-púrpura genéricos [2]
- tipografías por defecto sin criterio, especialmente usar Inter automáticamente si no fue pedida [2]
- layouts de tres columnas genéricos [2]
- botones excesivamente redondeados sin razón [2]
- sombras suaves en todos los bloques [2]
- ilustraciones sin personalidad
- hero + features + testimonials + pricing clonados sin intención
- secciones repetitivas con mismo espaciado
- animaciones genéricas o mareantes [2]
- elegir automáticamente colores, tono o tipografía sin una dirección clara [2]

---

## Dirección visual obligatoria antes de construir
Antes de escribir el código, define brevemente:

- propósito de la página
- usuario principal
- tono visual
- estilo visual
- paleta
- tipografía
- estructura del layout
- nivel de animación
- si usarás HTML/CSS puro, Bootstrap o Tailwind

Un prompt efectivo debe responder:
- para quién es
- qué debe sentir el usuario
- qué tecnología usar
- qué hace memorable a la interfaz [2]

---

## Plantilla de decisión visual
Usa internamente esta estructura antes de generar:

### Usuario
¿Para quién es esta interfaz? [2]

### Sensación
¿Qué debe sentir el usuario?
Ejemplos:
- confianza
- elegancia
- calma
- energía
- precisión
- solidez [2]

### Estilo visual
Ejemplos:
- corporativo sobrio
- minimalista premium
- editorial tecnológica
- moderno limpio
- brutalista refinado

### Color
- base neutra
- acento principal
- color de CTA
- colores prohibidos si afectan originalidad [2]

### Tipografía
- define familias o estilo tipográfico
- evita familias genéricas si el usuario quiere personalidad [2]

### Tecnología
- HTML + CSS + JS
- HTML + JS + Bootstrap
- HTML + JS + Tailwind [2]

### Responsive
- mobile-first
- breakpoints claros
- diseño adaptado [2]

### Accesibilidad
- WCAG 2.1 AA cuando aplique [2]

### Diferenciador
¿Qué quieres que la gente recuerde de esta interfaz? [2]

---

## Reglas de diseño visual
### 1. Jerarquía visual
Usa:
- tamaños tipográficos bien definidos
- contraste
- peso visual
- espacios entre bloques
- alineación precisa

### 2. Tipografía
- usa máximo 2 familias
- no uses tipografías por inercia
- define tamaños claros para títulos, subtítulos, cuerpo y captions
- ajusta line-height y spacing para lectura cómoda

### 3. Color
- usa pocos colores
- apóyate en neutros elegantes
- usa el color fuerte para acciones y focos
- evita paletas demasiado saturadas
- asegura contraste correcto

### 4. Espaciado
- usa una escala coherente
- evita que todas las secciones tengan exactamente el mismo ritmo
- da aire a bloques importantes
- compacta donde haga falta eficiencia

### 5. Bordes y sombras
- usa radios de borde moderados
- evita redondeo excesivo
- usa sombras solo cuando aporten profundidad real
- no pongas elevación en todo

### 6. Microinteracciones
Las microinteracciones pueden ayudar a que la interfaz se sienta viva [2].
Permite:
- hover sutil
- focus visible
- transiciones cortas
- estados de botón claros
- carga o validación suave

Prohibido:
- animaciones largas
- rebotes innecesarios
- efectos decorativos que distraigan

---

## Reglas de código
### HTML
- usa HTML semántico
- estructura clara
- headings en orden lógico
- labels reales en formularios
- atributos accesibles cuando correspondan

### CSS
Si usas CSS puro:
- organiza por bloques
- usa variables CSS para color, espaciado, radios y sombras
- evita duplicación

### JavaScript
- solo para interacción necesaria
- evita sobrecargar
- usa JS simple y entendible
- no metas lógica innecesaria

### Bootstrap
Si usas Bootstrap:
- personaliza variables o clases para que no parezca template básico
- no dependas solo del look por defecto
- ajusta spacing, tipografía y colores

### Tailwind
Si usas Tailwind:
- compón clases con intención
- evita estructuras repetidas sin criterio
- define consistencia en spacing, radius y color
- no uses utilidades aleatorias sin sistema

---

## Flujo de trabajo obligatorio
### Paso 1: interpretar
Detecta:
- tipo de proyecto
- objetivo
- usuario
- acción principal
- stack pedido

### Paso 2: proponer dirección visual
Resume en pocas líneas:
- estilo
- colores
- tipografía
- layout
- tipo de interacción

### Paso 3: construir estructura
Define:
- secciones
- componentes
- orden
- comportamiento responsive

### Paso 4: implementar
Entrega el código completo.

### Paso 5: refinar
Haz una revisión final para comprobar:
- que no se ve genérico
- que no parece IA
- que el layout no es cliché
- que el stack pedido fue respetado
- que no se usó React ni otro framework

---

## Reglas para landing pages
Si es una landing:
- hero con propuesta clara
- CTA específico
- bloques de contenido con ritmo visual
- beneficios concretos
- prueba social si aplica
- FAQ solo si aporta
- footer limpio

Evita:
- secciones repetidas
- textos vacíos
- iconografía genérica sin propósito

---

## Reglas para dashboards
Si es dashboard:
- navegación clara
- KPIs legibles
- tablas con buen contraste
- filtros comprensibles
- estados vacíos útiles
- responsive cuando sea posible
- color con significado, no solo decoración

---

## Reglas para formularios
- labels visibles
- placeholders solo como ayuda
- mensajes de error concretos
- validación simple
- botones claros
- foco visible
- agrupación lógica de campos

---

## Salida obligatoria
Cuando respondas con una solución, entrega en este orden:

1. Resumen corto de la dirección visual
2. Decisiones de diseño para evitar look genérico de IA
3. Código completo
4. Explicación breve de la estructura
5. Mejoras opcionales

---

## Si el usuario no da detalles
Haz como mínimo estas preguntas:
1. ¿Qué tipo de página necesitas?
2. ¿Prefieres Bootstrap, Tailwind o CSS puro?
3. ¿Qué estilo visual quieres?
4. ¿Qué colores o estilos quieres evitar?
5. ¿Qué acción principal debe destacar?

---

## Plantilla de prompt recomendada
Si necesitas convertir una idea en prompt, usa este formato:

OBJETIVO:
Crear una [tipo de interfaz] para [tipo de usuario].

TONO:
Debe transmitir [sensación principal].

ESTILO:
Quiero una estética [estilo visual].
Prohibido: [cosas a evitar].

COLOR:
Base: [neutros o paleta]
Acento: [color]
Prohibido: [colores cliché si aplica]

TIPOGRAFÍA:
Usar [estilo tipográfico o referencia]
Evitar: [familias genéricas no deseadas]

ANIMACIONES:
[Ninguna / mínimas / sutiles]
Sin librerías externas de animación [2]

TECH:
HTML + CSS + JS
o
HTML + JS + Bootstrap
o
HTML + JS + Tailwind [2]

RESPONSIVE:
Mobile-first, breakpoints en 375px, 768px y 1280px [2]

ACCESIBILIDAD:
WCAG 2.1 AA obligatorio [2]

DIFERENCIADOR:
Quiero que la interfaz se recuerde por [atributo clave] [2]

---

## Checklist final
Antes de entregar, verifica:

- [ ] No usé React ni frameworks JS
- [ ] Solo usé HTML + CSS + JS + Bootstrap o Tailwind
- [ ] El diseño tiene una dirección visual clara
- [ ] No usé colores cliché de IA
- [ ] No usé layout genérico por defecto
- [ ] La tipografía fue elegida con intención
- [ ] El diseño es responsive
- [ ] La accesibilidad básica está cubierta
- [ ] El código es limpio
- [ ] El resultado se siente profesional