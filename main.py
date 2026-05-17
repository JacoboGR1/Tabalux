from fastapi import FastAPI, Request, Form, Depends
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from datetime import datetime, timedelta
from auth import (
    authenticate_user, 
    create_access_token, 
    get_current_user,
    get_consultor_user,
    get_manager_user,
    get_cliente_user
)

app = FastAPI(title="Tabalux S.A.S. - Sistema de Tickets")

# Mount static files directory
app.mount("/static", StaticFiles(directory="static"), name="static")

# Configure templates
templates = Jinja2Templates(directory="templates")

# Base de datos temporal de tickets (en producción usar base de datos real)
TICKETS_DB = [
    {
        "id": "TK-1000",
        "subject": "Error en sistema de facturación",
        "priority": "high",
        "priority_label": "Alta",
        "description": "El sistema no genera facturas correctamente",
        "status": "open",
        "status_label": "Abierto",
        "created_by": "cliente1",
        "created_at": "15/05/2026 10:30",
        "assigned_to": "consultor1",
        "client_name": "Juan Pérez"
    },
    {
        "id": "TK-1001",
        "subject": "Solicitud de acceso a módulo de reportes",
        "priority": "medium",
        "priority_label": "Media",
        "description": "Necesito acceso al módulo de reportes avanzados",
        "status": "in_progress",
        "status_label": "En Progreso",
        "created_by": "cliente1",
        "created_at": "16/05/2026 14:15",
        "assigned_to": "consultor1",
        "client_name": "Juan Pérez"
    },
    {
        "id": "TK-1002",
        "subject": "Problema con inicio de sesión",
        "priority": "critical",
        "priority_label": "Crítica",
        "description": "No puedo acceder al sistema desde esta mañana",
        "status": "open",
        "status_label": "Abierto",
        "created_by": "cliente1",
        "created_at": "17/05/2026 08:00",
        "assigned_to": "consultor1",
        "client_name": "Juan Pérez"
    }
]
TICKET_COUNTER = 1003


@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    """Página de inicio - Login"""
    return templates.TemplateResponse(
        "login.html",
        {"request": request}
    )


@app.get("/test-navigation", response_class=HTMLResponse)
async def test_navigation():
    """Página de prueba de navegación"""
    with open("test_navigation.html", "r", encoding="utf-8") as f:
        return HTMLResponse(content=f.read())


@app.post("/login")
async def login(request: Request, username: str = Form(...), password: str = Form(...)):
    """Procesar login"""
    user = authenticate_user(username, password)
    
    if not user:
        return templates.TemplateResponse(
            "login.html",
            {
                "request": request, 
                "error": "Usuario o contraseña incorrectos",
                "username": username
            }
        )
    
    # Crear token JWT
    access_token = create_access_token(
        data={"sub": user["username"], "role": user["role"]}
    )
    
    # Redirigir según el rol
    if user["role"] == "consultor":
        response = RedirectResponse(url="/dashboard/consultor", status_code=303)
    elif user["role"] == "manager":
        response = RedirectResponse(url="/dashboard/ejecutivo", status_code=303)
    else:  # cliente
        response = RedirectResponse(url="/cliente/dashboard", status_code=303)
    
    # Guardar token en cookie
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        max_age=28800,  # 8 horas
        samesite="lax"
    )
    
    return response


@app.get("/logout")
async def logout():
    """Cerrar sesión"""
    response = RedirectResponse(url="/", status_code=303)
    response.delete_cookie("access_token")
    return response


@app.get("/dashboard/consultor", response_class=HTMLResponse)
async def dashboard_consultor(request: Request, user: dict = Depends(get_consultor_user)):
    """Dashboard del Consultor"""
    # Calcular estadísticas para el consultor
    total_tickets = len(TICKETS_DB)
    assigned_to_me = len([t for t in TICKETS_DB if t.get("assigned_to") == user["username"]])
    pending_review = len([t for t in TICKETS_DB if t["status"] == "pending"])
    in_progress = len([t for t in TICKETS_DB if t["status"] == "in_progress"])
    resolved_week = len([t for t in TICKETS_DB if t["status"] == "resolved"])
    
    # Tickets activos del consultor
    my_tickets = [t for t in TICKETS_DB if t.get("assigned_to") == user["username"] or t["status"] == "open"][:10]
    
    return templates.TemplateResponse(
        "stitch_unified_ticket_management_portal/dashboard_del_consultor_ticketpro/code.html",
        {
            "request": request,
            "title": "Dashboard Consultor - Tabalux S.A.S.",
            "user": user,
            "total_tickets": total_tickets,
            "assigned_to_me": assigned_to_me,
            "pending_review": pending_review,
            "in_progress": in_progress,
            "resolved_week": resolved_week,
            "my_tickets": my_tickets
        }
    )


@app.get("/dashboard/ejecutivo", response_class=HTMLResponse)
async def dashboard_ejecutivo(request: Request, user: dict = Depends(get_manager_user)):
    """Dashboard Ejecutivo"""
    # Calcular estadísticas ejecutivas
    total_tickets = len(TICKETS_DB)
    open_tickets = len([t for t in TICKETS_DB if t["status"] in ["open", "in_progress", "pending"]])
    closed_tickets = len([t for t in TICKETS_DB if t["status"] == "resolved"])
    overdue_tickets = len([t for t in TICKETS_DB if t.get("priority") == "critical"])
    
    # Calcular tiempo promedio (simulado)
    avg_resolution_time = "4.2"
    sla_compliance = "96.8"
    
    return templates.TemplateResponse(
        "stitch_unified_ticket_management_portal/dashboard_ejecutivo_ticketpro/code.html",
        {
            "request": request,
            "title": "Dashboard Ejecutivo - Tabalux S.A.S.",
            "user": user,
            "total_tickets": total_tickets,
            "open_tickets": open_tickets,
            "closed_tickets": closed_tickets,
            "overdue_tickets": overdue_tickets,
            "avg_resolution_time": avg_resolution_time,
            "sla_compliance": sla_compliance
        }
    )


@app.get("/cliente/dashboard", response_class=HTMLResponse)
async def cliente_dashboard(request: Request, user: dict = Depends(get_cliente_user)):
    """Dashboard del Cliente"""
    # Filtrar tickets del usuario actual
    user_tickets = [t for t in TICKETS_DB if t["created_by"] == user["username"]]
    
    return templates.TemplateResponse(
        "cliente_dashboard.html",
        {
            "request": request, 
            "title": "Portal Cliente - Tabalux S.A.S.", 
            "user": user,
            "tickets": user_tickets
        }
    )


@app.post("/cliente/crear-ticket")
async def crear_ticket(
    request: Request,
    subject: str = Form(...),
    priority: str = Form(...),
    description: str = Form(...),
    user: dict = Depends(get_cliente_user)
):
    """Crear nuevo ticket"""
    global TICKET_COUNTER
    
    # Crear ticket
    ticket = {
        "id": f"TK-{TICKET_COUNTER}",
        "subject": subject,
        "priority": priority,
        "priority_label": {
            "low": "Baja",
            "medium": "Media",
            "high": "Alta",
            "critical": "Crítica"
        }[priority],
        "description": description,
        "status": "open",
        "status_label": "Abierto",
        "created_by": user["username"],
        "created_at": datetime.now().strftime("%d/%m/%Y %H:%M"),
        "assigned_to": "consultor1",  # Auto-asignar al consultor por defecto
        "client_name": user.get("full_name", user["username"])
    }
    
    TICKETS_DB.append(ticket)
    TICKET_COUNTER += 1
    
    # Redirigir con mensaje de éxito
    user_tickets = [t for t in TICKETS_DB if t["created_by"] == user["username"]]
    
    return templates.TemplateResponse(
        "cliente_dashboard.html",
        {
            "request": request,
            "title": "Portal Cliente - Tabalux S.A.S.",
            "user": user,
            "tickets": user_tickets,
            "success": f"Ticket {ticket['id']} creado exitosamente"
        }
    )


# ============================================
# RUTAS DE NAVEGACIÓN DEL SIDEBAR
# ============================================

@app.get("/tickets/all", response_class=HTMLResponse)
async def all_tickets(request: Request, user: dict = Depends(get_current_user)):
    """Vista de todos los tickets"""
    if user["role"] not in ["consultor", "manager"]:
        return RedirectResponse(url="/cliente/dashboard", status_code=302)
    
    return templates.TemplateResponse(
        "all_tickets.html",
        {
            "request": request,
            "title": "Todos los Tickets - Tabalux S.A.S.",
            "user": user,
            "tickets": TICKETS_DB
        }
    )


@app.get("/tickets/my-queue", response_class=HTMLResponse)
async def my_queue(request: Request, user: dict = Depends(get_current_user)):
    """Vista de mi cola de tickets"""
    if user["role"] not in ["consultor", "manager"]:
        return RedirectResponse(url="/cliente/dashboard", status_code=302)
    
    # Filtrar tickets asignados al usuario actual
    my_tickets = [t for t in TICKETS_DB if t.get("assigned_to") == user["username"]]
    
    return templates.TemplateResponse(
        "my_queue.html",
        {
            "request": request,
            "title": "Mi Cola - Tabalux S.A.S.",
            "user": user,
            "tickets": my_tickets
        }
    )


@app.get("/reports", response_class=HTMLResponse)
async def reports(request: Request, user: dict = Depends(get_current_user)):
    """Vista de reportes y estadísticas"""
    if user["role"] not in ["consultor", "manager"]:
        return RedirectResponse(url="/cliente/dashboard", status_code=302)
    
    return templates.TemplateResponse(
        "reports.html",
        {
            "request": request,
            "title": "Reportes y Estadísticas - Tabalux S.A.S.",
            "user": user,
            "total_tickets": len(TICKETS_DB),
            "open_tickets": len([t for t in TICKETS_DB if t["status"] in ["open", "in_progress", "pending"]]),
            "closed_tickets": len([t for t in TICKETS_DB if t["status"] == "resolved"]),
            "tickets": TICKETS_DB
        }
    )


@app.get("/team", response_class=HTMLResponse)
async def team(request: Request, user: dict = Depends(get_current_user)):
    """Vista del equipo"""
    if user["role"] not in ["consultor", "manager"]:
        return RedirectResponse(url="/cliente/dashboard", status_code=302)
    
    return templates.TemplateResponse(
        "team.html",
        {
            "request": request,
            "title": "Equipo - Tabalux S.A.S.",
            "user": user,
            "tickets": TICKETS_DB
        }
    )


@app.get("/settings", response_class=HTMLResponse)
async def settings(request: Request, user: dict = Depends(get_current_user)):
    """Vista de configuración"""
    if user["role"] not in ["consultor", "manager"]:
        return RedirectResponse(url="/cliente/dashboard", status_code=302)
    
    return templates.TemplateResponse(
        "settings.html",
        {
            "request": request,
            "title": "Configuración - Tabalux S.A.S.",
            "user": user
        }
    )


@app.get("/support", response_class=HTMLResponse)
async def support(request: Request, user: dict = Depends(get_current_user)):
    """Vista de soporte"""
    if user["role"] not in ["consultor", "manager"]:
        return RedirectResponse(url="/cliente/dashboard", status_code=302)
    
    return templates.TemplateResponse(
        "support.html",
        {
            "request": request,
            "title": "Soporte - Tabalux S.A.S.",
            "user": user
        }
    )


@app.get("/ticket/{ticket_id}", response_class=HTMLResponse)
async def ticket_detail(request: Request, ticket_id: str, user: dict = Depends(get_current_user)):
    """Vista de detalle de un ticket"""
    # Buscar el ticket
    ticket = next((t for t in TICKETS_DB if t["id"] == ticket_id), None)
    
    if not ticket:
        return RedirectResponse(url="/tickets/all", status_code=302)
    
    return templates.TemplateResponse(
        "stitch_unified_ticket_management_portal/detalle_de_ticket_ticketpro/code.html",
        {
            "request": request,
            "title": f"Ticket {ticket_id} - Tabalux S.A.S.",
            "user": user,
            "ticket": ticket
        }
    )


@app.get("/vista-operacional", response_class=HTMLResponse)
async def vista_operacional(request: Request, user: dict = Depends(get_current_user)):
    """Vista Operacional"""
    return templates.TemplateResponse(
        "stitch_unified_ticket_management_portal/vista_operacional_ticketpro/code.html",
        {"request": request, "title": "Vista Operacional - Tabalux S.A.S.", "user": user}
    )


@app.get("/ticket/{ticket_id}", response_class=HTMLResponse)
async def detalle_ticket(request: Request, ticket_id: str, user: dict = Depends(get_current_user)):
    """Detalle de Ticket"""
    return templates.TemplateResponse(
        "stitch_unified_ticket_management_portal/detalle_de_ticket_ticketpro/code.html",
        {"request": request, "title": f"Ticket {ticket_id} - Tabalux S.A.S.", "ticket_id": ticket_id, "user": user}
    )


@app.get("/estadisticas", response_class=HTMLResponse)
async def estadisticas(request: Request, user: dict = Depends(get_current_user)):
    """Módulo de Estadísticas"""
    return templates.TemplateResponse(
        "stitch_unified_ticket_management_portal/m_dulo_de_estad_sticas_ticketpro/code.html",
        {"request": request, "title": "Estadísticas - Tabalux S.A.S.", "user": user}
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

# Made with Bob - Tabalux S.A.S.
