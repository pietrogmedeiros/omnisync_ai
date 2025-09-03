"""
Modelos Pydantic para validação de dados da API de otimização de produtos.
"""

from typing import Dict, List, Any, Optional
from pydantic import BaseModel, Field


class ProductData(BaseModel):
    """
    Modelo para os dados do produto.
    """
    generic_title: str = Field(..., description="Título genérico do produto")
    description: str = Field(..., description="Descrição do produto")
    brand: str = Field(..., description="Marca do produto")
    model: str = Field(..., description="Modelo do produto")
    attributes: Dict[str, Any] = Field(
        default_factory=dict, 
        description="Atributos adicionais do produto"
    )


class OptimizationRequest(BaseModel):
    """
    Modelo para a requisição de otimização.
    """
    product_data: ProductData = Field(..., description="Dados do produto a ser otimizado")
    marketplaces: List[str] = Field(
        ..., 
        min_items=1,
        description="Lista de marketplaces para otimização"
    )


class OptimizationResponse(BaseModel):
    """
    Modelo para a resposta da otimização.
    """
    success: bool = Field(..., description="Indica se a operação foi bem-sucedida")
    data: Optional[Dict[str, Any]] = Field(
        default=None, 
        description="Dados otimizados retornados pelo assistente"
    )
    error: Optional[str] = Field(
        default=None, 
        description="Mensagem de erro, se houver"
    )
    thread_id: Optional[str] = Field(
        default=None, 
        description="ID do thread criado na OpenAI"
    )


class ErrorResponse(BaseModel):
    """
    Modelo para respostas de erro.
    """
    success: bool = Field(default=False, description="Sempre False para erros")
    error: str = Field(..., description="Mensagem de erro")
    details: Optional[str] = Field(default=None, description="Detalhes adicionais do erro")
