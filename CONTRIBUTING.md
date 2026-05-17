# 🤝 Guía de Contribución - Tabalux

¡Gracias por tu interés en contribuir a Tabalux! Este documento proporciona pautas para contribuir al proyecto.

## 📋 Tabla de Contenidos

- [Código de Conducta](#código-de-conducta)
- [¿Cómo Puedo Contribuir?](#cómo-puedo-contribuir)
- [Proceso de Desarrollo](#proceso-de-desarrollo)
- [Estándares de Código](#estándares-de-código)
- [Proceso de Pull Request](#proceso-de-pull-request)
- [Reporte de Bugs](#reporte-de-bugs)
- [Sugerencias de Mejoras](#sugerencias-de-mejoras)

## 📜 Código de Conducta

Este proyecto se adhiere a un código de conducta. Al participar, se espera que mantengas este código. Por favor reporta comportamientos inaceptables a través de los issues del proyecto.

### Nuestros Estándares

- Usar lenguaje acogedor e inclusivo
- Respetar diferentes puntos de vista y experiencias
- Aceptar críticas constructivas con gracia
- Enfocarse en lo que es mejor para la comunidad
- Mostrar empatía hacia otros miembros de la comunidad

## 🚀 ¿Cómo Puedo Contribuir?

### Reportar Bugs

Los bugs se rastrean como [GitHub issues](https://github.com/JacoboGR1/Tabalux/issues). Antes de crear un issue:

1. **Verifica** que el bug no haya sido reportado previamente
2. **Usa** la plantilla de reporte de bugs si está disponible
3. **Incluye** toda la información relevante:
   - Descripción clara del problema
   - Pasos para reproducir
   - Comportamiento esperado vs actual
   - Screenshots si es aplicable
   - Información del entorno (OS, Python version, etc.)

### Sugerir Mejoras

Las sugerencias de mejoras también se rastrean como GitHub issues. Al crear una sugerencia:

1. **Usa un título claro y descriptivo**
2. **Proporciona una descripción detallada** de la mejora sugerida
3. **Explica por qué** esta mejora sería útil
4. **Incluye ejemplos** de cómo funcionaría

### Tu Primera Contribución de Código

¿No estás seguro por dónde empezar? Busca issues etiquetados como:

- `good first issue` - Issues apropiados para principiantes
- `help wanted` - Issues que necesitan atención

## 🔧 Proceso de Desarrollo

### 1. Fork y Clone

```bash
# Fork el repositorio en GitHub, luego:
git clone https://github.com/TU_USUARIO/Tabalux.git
cd Tabalux
```

### 2. Configurar Entorno de Desarrollo

```bash
# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt
```

### 3. Crear una Rama

```bash
# Crear y cambiar a una nueva rama
git checkout -b feature/nombre-de-tu-feature
# o
git checkout -b fix/nombre-del-bug
```

### 4. Hacer Cambios

- Escribe código limpio y bien documentado
- Sigue los estándares de código del proyecto
- Agrega comentarios donde sea necesario
- Actualiza la documentación si es necesario

### 5. Probar Cambios

```bash
# Ejecutar la aplicación
python main.py

# Verificar que todo funcione correctamente
# Probar en diferentes navegadores si es cambio de frontend
```

### 6. Commit

```bash
# Agregar archivos modificados
git add .

# Commit con mensaje descriptivo
git commit -m "tipo: descripción breve del cambio"
```

#### Tipos de Commit

- `feat`: Nueva característica
- `fix`: Corrección de bug
- `docs`: Cambios en documentación
- `style`: Cambios de formato (no afectan el código)
- `refactor`: Refactorización de código
- `test`: Agregar o modificar tests
- `chore`: Tareas de mantenimiento

**Ejemplos:**
```
feat: agregar filtro de búsqueda en dashboard
fix: corregir error en autenticación de usuarios
docs: actualizar README con nuevas instrucciones
```

### 7. Push

```bash
git push origin feature/nombre-de-tu-feature
```

## 📝 Estándares de Código

### Python

- Seguir [PEP 8](https://www.python.org/dev/peps/pep-0008/)
- Usar nombres descriptivos para variables y funciones
- Documentar funciones con docstrings
- Mantener funciones pequeñas y enfocadas

```python
def calcular_tiempo_respuesta(ticket_id: str) -> int:
    """
    Calcula el tiempo de respuesta de un ticket.
    
    Args:
        ticket_id: ID único del ticket
        
    Returns:
        Tiempo de respuesta en minutos
    """
    # Implementación
    pass
```

### JavaScript

- Usar ES6+ features
- Nombres descriptivos en camelCase
- Comentar lógica compleja
- Mantener funciones puras cuando sea posible

```javascript
/**
 * Filtra tickets por estado
 * @param {Array} tickets - Lista de tickets
 * @param {string} status - Estado a filtrar
 * @returns {Array} Tickets filtrados
 */
function filterTicketsByStatus(tickets, status) {
    return tickets.filter(ticket => ticket.status === status);
}
```

### HTML/CSS

- Usar indentación consistente (2 o 4 espacios)
- Nombres de clases descriptivos
- Seguir convenciones de Tailwind CSS si se usa
- Mantener HTML semántico

## 🔄 Proceso de Pull Request

1. **Asegúrate** de que tu código sigue los estándares del proyecto
2. **Actualiza** la documentación si es necesario
3. **Prueba** tu código exhaustivamente
4. **Crea** el Pull Request con:
   - Título claro y descriptivo
   - Descripción detallada de los cambios
   - Referencias a issues relacionados
   - Screenshots si hay cambios visuales

### Plantilla de Pull Request

```markdown
## Descripción
Breve descripción de los cambios realizados.

## Tipo de Cambio
- [ ] Bug fix
- [ ] Nueva característica
- [ ] Cambio que rompe compatibilidad
- [ ] Documentación

## ¿Cómo se ha probado?
Describe las pruebas realizadas.

## Checklist
- [ ] Mi código sigue los estándares del proyecto
- [ ] He realizado una auto-revisión de mi código
- [ ] He comentado mi código, especialmente en áreas difíciles
- [ ] He actualizado la documentación
- [ ] Mis cambios no generan nuevas advertencias
- [ ] He probado que mi fix es efectivo o que mi feature funciona
```

## 🐛 Reporte de Bugs

### Antes de Reportar

- Verifica que estás usando la última versión
- Busca en issues existentes
- Intenta reproducir el bug

### Al Reportar

Incluye:

1. **Título descriptivo**
2. **Pasos para reproducir**
   ```
   1. Ir a '...'
   2. Hacer click en '...'
   3. Scroll hasta '...'
   4. Ver error
   ```
3. **Comportamiento esperado**
4. **Comportamiento actual**
5. **Screenshots** (si aplica)
6. **Información del entorno**
   - OS: [ej. Windows 10]
   - Python: [ej. 3.9.0]
   - Navegador: [ej. Chrome 96]

## 💡 Sugerencias de Mejoras

### Áreas de Mejora

- **Performance**: Optimizaciones de velocidad
- **UI/UX**: Mejoras en la interfaz
- **Seguridad**: Mejoras en seguridad
- **Documentación**: Mejoras en docs
- **Testing**: Agregar tests
- **Accesibilidad**: Mejoras de accesibilidad

### Formato de Sugerencia

```markdown
**Problema actual:**
Descripción del problema o limitación actual.

**Solución propuesta:**
Descripción de cómo resolverías el problema.

**Alternativas consideradas:**
Otras soluciones que consideraste.

**Contexto adicional:**
Cualquier otra información relevante.
```

## 📚 Recursos Adicionales

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Python PEP 8](https://www.python.org/dev/peps/pep-0008/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)

## ❓ Preguntas

Si tienes preguntas sobre cómo contribuir:

1. Revisa la documentación existente
2. Busca en issues cerrados
3. Abre un nuevo issue con la etiqueta `question`

## 🙏 Agradecimientos

¡Gracias por contribuir a Tabalux! Cada contribución, grande o pequeña, es valiosa y apreciada.

---

**Última actualización:** Mayo 2024