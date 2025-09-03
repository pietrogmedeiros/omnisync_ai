"""
Configurações da aplicação.
"""

import os
from functools import lru_cache
from typing import Optional

from dotenv import load_dotenv

# Carrega as variáveis de ambiente do arquivo .env
load_dotenv()


class Settings:
    """
    Classe para gerenciar as configurações da aplicação.
    """
    
    def __init__(self):
        self.openai_api_key: Optional[str] = os.getenv("OPENAI_API_KEY")
        self.assistant_id: Optional[str] = os.getenv("ASSISTANT_ID")
        self.host: str = os.getenv("HOST", "0.0.0.0")
        self.port: int = int(os.getenv("PORT", "8000"))
        self.debug: bool = os.getenv("DEBUG", "false").lower() == "true"
        
        # Validações básicas
        if not self.openai_api_key:
            raise ValueError("OPENAI_API_KEY não encontrada nas variáveis de ambiente")
        
        if not self.assistant_id:
            raise ValueError("ASSISTANT_ID não encontrado nas variáveis de ambiente")

    @property
    def cors_origins(self) -> list:
        """
        Lista de origens permitidas para CORS.
        """
        return [
            "http://localhost:3000",
            "http://localhost:3001", 
            "http://localhost:5173",  # Vite dev server
            "http://localhost:8080",
            "http://127.0.0.1:3000",
            "http://127.0.0.1:3001",
            "http://127.0.0.1:5173",  # Vite dev server
            "http://127.0.0.1:8080",
        ]


@lru_cache()
def get_settings() -> Settings:
    """
    Função para obter as configurações da aplicação (com cache).
    """
    return Settings()
