"""
Script para verificar que todas las rutas están correctamente definidas en main.py
"""

from main import app

print("=" * 60)
print("RUTAS REGISTRADAS EN LA APLICACIÓN")
print("=" * 60)

routes = []
for route in app.routes:
    if hasattr(route, 'path') and hasattr(route, 'methods'):
        methods = ', '.join(route.methods) if route.methods else 'N/A'
        routes.append((route.path, methods, route.name))

# Ordenar por path
routes.sort(key=lambda x: x[0])

print(f"\nTotal de rutas: {len(routes)}\n")

for path, methods, name in routes:
    print(f"  {methods:8} {path:40} -> {name}")

print("\n" + "=" * 60)
print("RUTAS ESPERADAS PARA EL SIDEBAR:")
print("=" * 60)

expected_routes = [
    "/",
    "/login",
    "/logout",
    "/dashboard/consultor",
    "/dashboard/ejecutivo",
    "/cliente/dashboard",
    "/cliente/crear-ticket",
    "/tickets/all",
    "/tickets/my-queue",
    "/reports",
    "/team",
    "/settings",
    "/support",
    "/ticket/{ticket_id}"
]

print("\nVerificando rutas esperadas:\n")
registered_paths = [r[0] for r in routes]

for expected in expected_routes:
    status = "✅" if expected in registered_paths else "❌"
    print(f"  {status} {expected}")

print("\n" + "=" * 60)

# Made with Bob
