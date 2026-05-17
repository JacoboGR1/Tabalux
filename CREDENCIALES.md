# 🔐 Credenciales de Acceso - Tabalux SAS

## 👥 Usuarios del Sistema

### 1. **Consultor** 👨‍💼
```
Usuario: consultor1
Contraseña: consultor123
```
**Acceso a:**
- Dashboard del Consultor
- Vista de tickets asignados
- Gestión de tickets

**URL después del login:** `http://localhost:8000/dashboard/consultor`

---

### 2. **Gerente/Manager** 👔
```
Usuario: gerente1
Contraseña: gerente123
```
**Acceso a:**
- Dashboard Ejecutivo
- Reportes y estadísticas
- Vista general de todos los tickets
- Métricas de rendimiento

**URL después del login:** `http://localhost:8000/dashboard/ejecutivo`

---

### 3. **Cliente** 👤
```
Usuario: cliente1
Contraseña: cliente123
```
**Acceso a:**
- Portal del Cliente
- Crear nuevos tickets
- Ver sus propios tickets
- Seguimiento de solicitudes

**URL después del login:** `http://localhost:8000/cliente/dashboard`

---

## 🚀 Cómo Usar

### Paso 1: Instalar Dependencias
```bash
pip install -r requirements.txt
```

### Paso 2: Iniciar el Servidor
```bash
python main.py
```

### Paso 3: Acceder al Sistema
1. Abre tu navegador en: `http://localhost:8000`
2. Ingresa las credenciales según tu rol
3. Serás redirigido automáticamente a tu dashboard correspondiente

---

## 🔄 Flujo de Autenticación

```
Login (/) 
  ↓
Validar Credenciales
  ↓
Crear Token JWT
  ↓
Redirigir según Rol:
  ├─ Consultor → /dashboard/consultor
  ├─ Manager → /dashboard/ejecutivo
  └─ Cliente → /cliente/dashboard
```

---

## 🎯 Funcionalidades por Rol

### **Consultor:**
- ✅ Ver tickets asignados
- ✅ Actualizar estado de tickets
- ✅ Agregar comentarios
- ✅ Ver métricas personales

### **Manager:**
- ✅ Vista ejecutiva completa
- ✅ Reportes y gráficos
- ✅ Análisis de rendimiento
- ✅ Gestión de equipo

### **Cliente:**
- ✅ Crear nuevos tickets
- ✅ Ver historial de tickets propios
- ✅ Seguimiento de solicitudes
- ✅ Priorizar tickets (Baja, Media, Alta, Crítica)

---

## 🔒 Seguridad

- **Tokens JWT:** Sesiones seguras con expiración de 8 horas
- **Cookies HttpOnly:** Protección contra XSS
- **Contraseñas Hasheadas:** Usando bcrypt
- **Control de Acceso:** Validación de roles en cada ruta

---

## 🛠️ Desarrollo

### Agregar Nuevos Usuarios

Edita el archivo `auth.py` y agrega usuarios en `USERS_DB`:

```python
"nuevo_usuario": {
    "username": "nuevo_usuario",
    "password_hash": pwd_context.hash("contraseña"),
    "role": "consultor",  # o "manager" o "cliente"
    "full_name": "Nombre Completo",
    "email": "email@tabalux.com"
}
```

### Cambiar Tiempo de Expiración de Sesión

En `auth.py`, modifica:
```python
ACCESS_TOKEN_EXPIRE_MINUTES = 480  # 8 horas (en minutos)
```

---

## 📝 Notas Importantes

1. **Primera vez:** Instala las dependencias con `pip install -r requirements.txt`
2. **Puerto ocupado:** Si el puerto 8000 está en uso, cámbialo en `main.py` línea 196
3. **Cerrar sesión:** Usa el botón "Salir" en cualquier dashboard
4. **Tickets:** Los tickets se almacenan en memoria (se pierden al reiniciar el servidor)
5. **Producción:** Para producción, implementa una base de datos real (PostgreSQL, MySQL, etc.)

---

## 🐛 Solución de Problemas

**Error: "No autenticado"**
- Solución: Vuelve a hacer login en `http://localhost:8000`

**Error: "Acceso denegado"**
- Solución: Estás intentando acceder a una ruta que no corresponde a tu rol

**Error: "Token expirado"**
- Solución: Tu sesión expiró después de 8 horas. Vuelve a hacer login

**Error: "ModuleNotFoundError"**
- Solución: Ejecuta `pip install -r requirements.txt`

---

## 📞 Soporte

Para más información, consulta:
- [`INSTRUCCIONES_EJECUCION.md`](INSTRUCCIONES_EJECUCION.md) - Guía de ejecución
- [`ORGANIZATION_GUIDE.md`](ORGANIZATION_GUIDE.md) - Organización de archivos
- [`auth.py`](auth.py) - Sistema de autenticación

---

**Sistema desarrollado para Tabalux SAS** 🚀
**Versión:** 1.0
**Fecha:** 2024