# 🎫 Tabalux - Sistema de Gestión de Tickets

Sistema completo de gestión de tickets empresarial desarrollado con FastAPI, diseñado para Tabalux S.A.S. Incluye dashboards diferenciados por roles, gestión de tickets, reportes y estadísticas en tiempo real.

![Python](https://img.shields.io/badge/Python-3.7+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 🌟 Características Principales

- **🔐 Sistema de Autenticación Multi-Rol**: JWT con control de acceso basado en roles
- **👥 Tres Tipos de Usuario**: Consultores, Gerentes y Clientes
- **📊 Dashboards Personalizados**: Interfaces específicas para cada rol
- **🎯 Gestión Completa de Tickets**: Creación, asignación, seguimiento y resolución
- **📈 Reportes y Estadísticas**: Métricas en tiempo real y análisis de rendimiento
- **🎨 Interfaz Moderna**: Diseño responsive con Tailwind CSS y Material Icons
- **⚡ Alto Rendimiento**: Construido con FastAPI para máxima velocidad

## 📋 Requisitos Previos

- Python 3.7 o superior
- pip (gestor de paquetes de Python)

## 🚀 Instalación Rápida

1. **Clonar el repositorio**
```bash
git clone https://github.com/JacoboGR1/Tabalux.git
cd Tabalux
```

2. **Crear entorno virtual**
```bash
python -m venv venv
```

3. **Activar entorno virtual**

Windows:
```bash
venv\Scripts\activate
```

Linux/Mac:
```bash
source venv/bin/activate
```

4. **Instalar dependencias**
```bash
pip install -r requirements.txt
```

5. **Ejecutar la aplicación**
```bash
python main.py
```

La aplicación estará disponible en: `http://localhost:8000`

## 👥 Credenciales de Acceso

### Consultor
```
Usuario: consultor1
Contraseña: consultor123
Dashboard: /dashboard/consultor
```

### Gerente/Manager
```
Usuario: gerente1
Contraseña: gerente123
Dashboard: /dashboard/ejecutivo
```

### Cliente
```
Usuario: cliente1
Contraseña: cliente123
Dashboard: /cliente/dashboard
```

> 📝 **Nota**: Para más detalles sobre credenciales y funcionalidades, consulta [`CREDENCIALES.md`](CREDENCIALES.md)

## 📁 Estructura del Proyecto

```
Tabalux/
├── main.py                          # Aplicación principal FastAPI
├── auth.py                          # Sistema de autenticación y JWT
├── requirements.txt                 # Dependencias del proyecto
├── README.md                        # Este archivo
├── CREDENCIALES.md                  # Guía de credenciales y acceso
├── static/                          # Archivos estáticos
│   ├── css/
│   │   ├── style.css               # Estilos personalizados
│   │   └── material-icons.css      # Iconos Material Design
│   ├── js/
│   │   ├── main.js                 # JavaScript principal
│   │   ├── app.js                  # Lógica de aplicación
│   │   ├── filters.js              # Filtros de tickets
│   │   ├── dashboard-consultor.js  # Dashboard del consultor
│   │   └── sidebar-navigation.js   # Navegación lateral
│   └── images/                     # Imágenes y recursos
└── templates/                       # Plantillas HTML
    ├── base.html                   # Plantilla base
    ├── login.html                  # Página de login
    ├── all_tickets.html            # Vista de todos los tickets
    ├── my_queue.html               # Cola personal de tickets
    ├── reports.html                # Reportes
    ├── settings.html               # Configuración
    └── stitch_unified_ticket_management_portal/
        ├── dashboard_del_consultor_ticketpro/
        ├── dashboard_ejecutivo_ticketpro/
        ├── vista_operacional_ticketpro/
        ├── detalle_de_ticket_ticketpro/
        └── m_dulo_de_estad_sticas_ticketpro/
```

## 🎯 Funcionalidades por Rol

### 👨‍💼 Consultor
- ✅ Dashboard personalizado con tickets asignados
- ✅ Actualización de estado de tickets
- ✅ Gestión de prioridades
- ✅ Agregar comentarios y notas
- ✅ Métricas de rendimiento personal

### 👔 Gerente/Manager
- ✅ Dashboard ejecutivo con vista completa
- ✅ Reportes y estadísticas avanzadas
- ✅ Análisis de rendimiento del equipo
- ✅ Gestión de asignaciones
- ✅ Métricas de SLA y tiempos de respuesta

### 👤 Cliente
- ✅ Portal de autoservicio
- ✅ Creación de nuevos tickets
- ✅ Seguimiento de solicitudes
- ✅ Historial completo de tickets
- ✅ Priorización de solicitudes

## 🛠️ Tecnologías Utilizadas

- **Backend**: FastAPI 0.104.1
- **Servidor**: Uvicorn 0.24.0
- **Plantillas**: Jinja2 3.1.2
- **Autenticación**: JWT (PyJWT 2.8.0, python-jose 3.3.0)
- **Seguridad**: Passlib con bcrypt 4.1.2
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Estilos**: Tailwind CSS, Material Icons
- **Formularios**: python-multipart 0.0.6

## 🔒 Seguridad

- **Tokens JWT**: Sesiones seguras con expiración configurable (8 horas por defecto)
- **Cookies HttpOnly**: Protección contra ataques XSS
- **Contraseñas Hasheadas**: Usando bcrypt para máxima seguridad
- **Control de Acceso**: Validación de roles en cada endpoint
- **CORS**: Configuración de políticas de origen cruzado

## 🌐 Rutas Principales

### Públicas
- `/` - Página de login
- `/docs` - Documentación interactiva de la API (Swagger UI)
- `/redoc` - Documentación alternativa (ReDoc)

### Protegidas (requieren autenticación)
- `/dashboard/consultor` - Dashboard del consultor
- `/dashboard/ejecutivo` - Dashboard ejecutivo
- `/cliente/dashboard` - Portal del cliente
- `/tickets/all` - Vista de todos los tickets
- `/tickets/my-queue` - Cola personal
- `/reports` - Reportes y estadísticas
- `/settings` - Configuración

## 🚀 Despliegue

### Desarrollo
```bash
python main.py
```

### Producción con Uvicorn
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Docker (próximamente)
```bash
docker build -t tabalux .
docker run -p 8000:8000 tabalux
```

## 📝 Configuración

### Cambiar Puerto
Edita `main.py` línea 196:
```python
uvicorn.run(app, host="0.0.0.0", port=8000)
```

### Tiempo de Expiración de Sesión
Edita `auth.py`:
```python
ACCESS_TOKEN_EXPIRE_MINUTES = 480  # 8 horas
```

### Agregar Nuevos Usuarios
Edita `auth.py` en la sección `USERS_DB`:
```python
"nuevo_usuario": {
    "username": "nuevo_usuario",
    "password_hash": pwd_context.hash("contraseña"),
    "role": "consultor",  # o "manager" o "cliente"
    "full_name": "Nombre Completo",
    "email": "email@tabalux.com"
}
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

Consulta [`CONTRIBUTING.md`](CONTRIBUTING.md) para más detalles.

## 🐛 Reporte de Bugs

Si encuentras algún bug, por favor abre un [issue](https://github.com/JacoboGR1/Tabalux/issues) con:
- Descripción detallada del problema
- Pasos para reproducir
- Comportamiento esperado vs actual
- Screenshots si es aplicable
- Información del entorno (OS, Python version, etc.)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [`LICENSE`](LICENSE) para más detalles.

## 👨‍💻 Autor

**Jacobo Guerrero**
- GitHub: [@JacoboGR1](https://github.com/JacoboGR1)

## 🙏 Agradecimientos

Desarrollado para **Tabalux S.A.S.** con ❤️

## 📞 Soporte

Para preguntas o soporte:
- 📧 Email: soporte@tabalux.com
- 📝 Issues: [GitHub Issues](https://github.com/JacoboGR1/Tabalux/issues)
- 📖 Documentación: Ver archivos `.md` en el repositorio

---

**⭐ Si este proyecto te resulta útil, considera darle una estrella en GitHub!**