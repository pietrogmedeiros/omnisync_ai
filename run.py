#!/usr/bin/env python3
"""
Script para executar a API OmniSync.
"""

import uvicorn
from config import get_settings

if __name__ == "__main__":
    settings = get_settings()
    
    print(f"🚀 Iniciando OmniSync API...")
    print(f"📍 Host: {settings.host}")
    print(f"🔌 Porta: {settings.port}")
    print(f"🐛 Debug: {settings.debug}")
    print(f"📚 Documentação: http://{settings.host}:{settings.port}/docs")
    
    uvicorn.run(
        "main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug,
        log_level="info"
    )
