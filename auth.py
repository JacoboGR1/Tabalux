"""
Sistema de Autenticación para Tabalux SAS
Maneja login, sesiones y control de acceso por roles
"""

from datetime import datetime, timedelta
from typing import Optional
from fastapi import HTTPException, status, Depends, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import jwt
from passlib.context import CryptContext

# Configuración
SECRET_KEY = "tabalux-sas-secret-key-2024"  # En producción, usar variable de entorno
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 480  # 8 horas

# Contexto para hash de contraseñas
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# Base de datos de usuarios (en producción, usar base de datos real)
USERS_DB = {
    "consultor1": {
        "username": "consultor1",
        "password_hash": pwd_context.hash("consultor123"),
        "role": "consultor",
        "full_name": "Consultor Principal",
        "email": "consultor1@tabalux.com"
    },
    "gerente1": {
        "username": "gerente1",
        "password_hash": pwd_context.hash("gerente123"),
        "role": "manager",
        "full_name": "Gerente General",
        "email": "gerente1@tabalux.com"
    },
    "cliente1": {
        "username": "cliente1",
        "password_hash": pwd_context.hash("cliente123"),
        "role": "cliente",
        "full_name": "Cliente Corporativo",
        "email": "cliente1@empresa.com"
    }
}


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifica si la contraseña coincide con el hash"""
    return pwd_context.verify(plain_password, hashed_password)


def get_user(username: str) -> Optional[dict]:
    """Obtiene un usuario de la base de datos"""
    return USERS_DB.get(username)


def authenticate_user(username: str, password: str) -> Optional[dict]:
    """Autentica un usuario con username y password"""
    user = get_user(username)
    if not user:
        return None
    if not verify_password(password, user["password_hash"]):
        return None
    return user


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Crea un token JWT"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def decode_token(token: str) -> dict:
    """Decodifica y valida un token JWT"""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token expirado"
        )
    except jwt.JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido"
        )


def get_current_user_from_cookie(request: Request) -> dict:
    """Obtiene el usuario actual desde la cookie de sesión"""
    token = request.cookies.get("access_token")
    
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No autenticado"
        )
    
    payload = decode_token(token)
    username = payload.get("sub")
    
    if username is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido"
        )
    
    user = get_user(username)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario no encontrado"
        )
    
    return user


def require_role(allowed_roles: list):
    """Decorador para requerir roles específicos"""
    def role_checker(request: Request):
        user = get_current_user_from_cookie(request)
        if user["role"] not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Acceso denegado. Se requiere rol: {', '.join(allowed_roles)}"
            )
        return user
    return role_checker


# Dependencias para usar en las rutas
def get_current_user(request: Request) -> dict:
    """Dependencia para obtener el usuario actual"""
    return get_current_user_from_cookie(request)


def get_consultor_user(request: Request) -> dict:
    """Dependencia para rutas de consultor"""
    return require_role(["consultor"])(request)


def get_manager_user(request: Request) -> dict:
    """Dependencia para rutas de manager"""
    return require_role(["manager"])(request)


def get_cliente_user(request: Request) -> dict:
    """Dependencia para rutas de cliente"""
    return require_role(["cliente"])(request)

# Made with Bob
