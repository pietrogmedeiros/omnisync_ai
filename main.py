"""
API FastAPI para otimização de produtos usando OpenAI Assistants.
"""

import logging
from typing import Dict, Any

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from config import get_settings
from models import OptimizationRequest, OptimizationResponse, ErrorResponse
from openai_service import OpenAIAssistantService

# Configuração de logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Inicialização da aplicação FastAPI
app = FastAPI(
    title="OmniSync Product Optimization API",
    description="API para otimização de produtos para múltiplos marketplaces usando OpenAI",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configuração de CORS
settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if settings.debug else settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Inicialização do serviço OpenAI será feita sob demanda
# openai_service = OpenAIAssistantService()


@app.get("/", tags=["Health"])
async def health_check() -> Dict[str, str]:
    """
    Endpoint de verificação de saúde da API.
    """
    return {
        "status": "healthy",
        "message": "OmniSync Product Optimization API está rodando"
    }


@app.get("/health", tags=["Health"])
async def detailed_health_check() -> Dict[str, Any]:
    """
    Endpoint detalhado de verificação de saúde da API.
    """
    try:
        # Verifica se as configurações estão corretas
        settings = get_settings()
        
        return {
            "status": "healthy",
            "message": "API está funcionando corretamente",
            "version": "1.0.0",
            "config": {
                "openai_configured": bool(settings.openai_api_key),
                "assistant_configured": bool(settings.assistant_id),
                "debug_mode": settings.debug
            }
        }
    except Exception as e:
        logger.error(f"Erro na verificação de saúde: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Erro na configuração da API: {str(e)}"
        )


@app.post(
    "/api/optimize",
    response_model=OptimizationResponse,
    responses={
        400: {"model": ErrorResponse},
        500: {"model": ErrorResponse}
    },
    tags=["Optimization"]
)
async def optimize_product(request: OptimizationRequest) -> OptimizationResponse:
    """
    Endpoint principal para otimização de produtos.
    
    Recebe dados de um produto e uma lista de marketplaces,
    interage com a API de Assistentes da OpenAI para obter otimizações
    e retorna a resposta estruturada em JSON.
    
    Args:
        request: Dados do produto e lista de marketplaces
        
    Returns:
        Resposta com dados otimizados para cada marketplace
        
    Raises:
        HTTPException: Para erros de validação ou comunicação com OpenAI
    """
    try:
        logger.info(f"Iniciando otimização para produto: {request.product_data.generic_title}")
        logger.info(f"Marketplaces solicitados: {request.marketplaces}")
        
        # Validações adicionais
        if not request.marketplaces:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Lista de marketplaces não pode estar vazia"
            )
        
        # Chama o serviço OpenAI para otimização
        openai_service = OpenAIAssistantService()
        result = openai_service.optimize_product(
            product_data=request.product_data,
            marketplaces=request.marketplaces
        )
        
        logger.info(f"Otimização concluída com sucesso. Thread ID: {result.get('thread_id')}")
        
        # Retorna a resposta estruturada
        return OptimizationResponse(
            success=True,
            data=result.get("data"),
            thread_id=result.get("thread_id")
        )
        
    except HTTPException:
        # Re-raise HTTPExceptions para manter o status code correto
        raise
        
    except Exception as e:
        logger.error(f"Erro durante otimização: {str(e)}")
        
        # Retorna erro 500 para problemas internos
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content=ErrorResponse(
                success=False,
                error="Erro interno do servidor",
                details=str(e)
            ).model_dump()
        )


@app.exception_handler(ValueError)
async def value_error_handler(request, exc: ValueError):
    """
    Handler para erros de validação de configuração.
    """
    logger.error(f"Erro de configuração: {str(exc)}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content=ErrorResponse(
            success=False,
            error="Erro de configuração da API",
            details=str(exc)
        ).model_dump()
    )


@app.exception_handler(Exception)
async def general_exception_handler(request, exc: Exception):
    """
    Handler geral para exceções não tratadas.
    """
    logger.error(f"Erro não tratado: {str(exc)}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content=ErrorResponse(
            success=False,
            error="Erro interno do servidor",
            details="Um erro inesperado ocorreu"
        ).model_dump()
    )


if __name__ == "__main__":
    import uvicorn
    
    settings = get_settings()
    uvicorn.run(
        "main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug
    )
