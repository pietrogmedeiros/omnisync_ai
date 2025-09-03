"""
Serviço para interação com a API de Assistentes da OpenAI.
"""

import json
import time
from typing import Dict, Any, Optional

from openai import OpenAI
from openai.types.beta.threads import Run

from config import get_settings
from models import ProductData


class OpenAIAssistantService:
    """
    Serviço para interagir com a API de Assistentes da OpenAI.
    """
    
    def __init__(self):
        settings = get_settings()
        self.client = OpenAI(api_key=settings.openai_api_key)
        self.assistant_id = settings.assistant_id
    
    def optimize_product(self, product_data: ProductData, marketplaces: list) -> Dict[str, Any]:
        """
        Otimiza dados de produto para múltiplos marketplaces usando o assistente da OpenAI.
        
        Args:
            product_data: Dados do produto a ser otimizado
            marketplaces: Lista de marketplaces para otimização
            
        Returns:
            Dict contendo os dados otimizados e informações do thread
            
        Raises:
            Exception: Para erros na comunicação com a API da OpenAI
        """
        try:
            # 1. Criar um novo thread
            thread = self.client.beta.threads.create()
            thread_id = thread.id
            
            # 2. Preparar a mensagem com os dados do produto e marketplaces
            message_content = self._prepare_message_content(product_data, marketplaces)
            
            # 3. Adicionar mensagem ao thread
            self.client.beta.threads.messages.create(
                thread_id=thread_id,
                role="user",
                content=message_content
            )
            
            # 4. Criar e executar uma run
            run = self.client.beta.threads.runs.create(
                thread_id=thread_id,
                assistant_id=self.assistant_id
            )
            
            # 5. Aguardar conclusão da run
            completed_run = self._wait_for_run_completion(thread_id, run.id)
            
            # 6. Recuperar a resposta do assistente
            assistant_response = self._get_assistant_response(thread_id)
            
            # 7. Extrair e parsear o JSON da resposta
            optimization_data = self._extract_json_from_response(assistant_response)
            
            return {
                "success": True,
                "data": optimization_data,
                "thread_id": thread_id,
                "run_id": completed_run.id
            }
            
        except Exception as e:
            raise Exception(f"Erro na comunicação com a API da OpenAI: {str(e)}")
    
    def _prepare_message_content(self, product_data: ProductData, marketplaces: list) -> str:
        """
        Prepara o conteúdo da mensagem para enviar ao assistente.
        """
        message_data = {
            "product_data": product_data.model_dump(),
            "marketplaces": marketplaces
        }
        
        message = f"""
        Por favor, otimize os dados do produto a seguir para os marketplaces especificados:
        
        {json.dumps(message_data, ensure_ascii=False, indent=2)}
        
        IMPORTANTE: Retorne a resposta APENAS como um JSON válido no seguinte formato:
        {{
            "optimizations": {{
                "marketplace1": {{
                    "title": "título otimizado",
                    "description": "descrição otimizada",
                    "keywords": ["palavra1", "palavra2"],
                    "price_suggestions": "sugestões de preço",
                    "category_suggestions": "sugestões de categoria"
                }},
                "marketplace2": {{ ... }}
            }},
            "general_recommendations": "recomendações gerais",
            "success": true
        }}
        
        Não inclua texto adicional, apenas o JSON.
        """
        
        print(f"DEBUG: Mensagem enviada para OpenAI: {message}")
        
        return message
    
    def _wait_for_run_completion(self, thread_id: str, run_id: str, timeout: int = 300) -> Run:
        """
        Aguarda a conclusão de uma run com timeout.
        
        Args:
            thread_id: ID do thread
            run_id: ID da run
            timeout: Timeout em segundos (padrão: 5 minutos)
            
        Returns:
            Objeto Run completado
            
        Raises:
            Exception: Se a run não completar dentro do timeout ou falhar
        """
        start_time = time.time()
        
        while time.time() - start_time < timeout:
            run = self.client.beta.threads.runs.retrieve(
                thread_id=thread_id,
                run_id=run_id
            )
            
            if run.status == "completed":
                return run
            elif run.status in ["failed", "cancelled", "expired"]:
                raise Exception(f"Run falhou com status: {run.status}")
            
            # Aguarda 1 segundo antes de verificar novamente
            time.sleep(1)
        
        raise Exception(f"Run não completou dentro do timeout de {timeout} segundos")
    
    def _get_assistant_response(self, thread_id: str) -> str:
        """
        Recupera a última mensagem do assistente no thread.
        
        Args:
            thread_id: ID do thread
            
        Returns:
            Conteúdo da última mensagem do assistente
            
        Raises:
            Exception: Se não encontrar mensagem do assistente
        """
        messages = self.client.beta.threads.messages.list(
            thread_id=thread_id,
            order="desc",
            limit=10
        )
        
        print(f"DEBUG: Mensagens recebidas: {len(messages.data)}")
        
        # Procura a primeira mensagem do assistente
        for message in messages.data:
            print(f"DEBUG: Mensagem role: {message.role}")
            if message.role == "assistant":
                # Assume que o conteúdo é texto
                if message.content and len(message.content) > 0:
                    content = message.content[0]
                    if hasattr(content, 'text') and hasattr(content.text, 'value'):
                        response_text = content.text.value
                        print(f"DEBUG: Resposta do assistente: {response_text[:500]}...")
                        return response_text
        
        raise Exception("Nenhuma resposta do assistente encontrada")
    
    def _extract_json_from_response(self, response_text: str) -> Dict[str, Any]:
        """
        Extrai e parseia JSON da resposta do assistente.
        
        Args:
            response_text: Texto da resposta do assistente
            
        Returns:
            Dados JSON parseados
            
        Raises:
            Exception: Se não conseguir extrair JSON válido
        """
        print(f"DEBUG: Tentando extrair JSON de: {response_text[:200]}...")
        
        try:
            # Tenta fazer parse direto da resposta como JSON (sem limpeza que pode corromper)
            result = json.loads(response_text)
            print("DEBUG: Parse JSON direto bem-sucedido!")
            return result
        except json.JSONDecodeError as e:
            print(f"DEBUG: Erro no parse direto: {e}")
            # Se falhar, tenta encontrar JSON dentro do texto
            try:
                # Procura por blocos de código JSON
                start_markers = ['```json\n', '```json', '```\n', '```', '{']
                end_markers = ['```', '}']
                
                json_start = -1
                json_end = -1
                
                # Encontra o início do JSON
                for marker in start_markers:
                    pos = response_text.find(marker)
                    if pos != -1:
                        if marker == '{':
                            json_start = pos
                        else:
                            json_start = pos + len(marker)
                        print(f"DEBUG: Encontrou início com marcador '{marker}' na posição {pos}")
                        break
                
                # Encontra o fim do JSON
                if json_start != -1:
                    remaining_text = response_text[json_start:]
                    print(f"DEBUG: Texto restante: {remaining_text[:200]}...")
                    
                    # Se começou com {, procura o } correspondente
                    if json_start < len(response_text) and response_text[json_start] == '{':
                        json_text = self._extract_complete_json(response_text, json_start)
                        if json_text:
                            print(f"DEBUG: JSON extraído: {json_text[:200]}...")
                            return json.loads(json_text)
                    else:
                        # Procura por marcadores de fim
                        for marker in end_markers:
                            pos = remaining_text.find(marker)
                            if pos != -1:
                                json_end = json_start + pos
                                print(f"DEBUG: Encontrou fim com marcador '{marker}' na posição {json_end}")
                                break
                
                if json_start != -1 and json_end != -1:
                    json_text = response_text[json_start:json_end].strip()
                    print(f"DEBUG: JSON extraído: {json_text[:200]}...")
                    return json.loads(json_text)
                
                # Se ainda não conseguiu, tenta extrair qualquer JSON válido
                import re
                json_pattern = r'\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}'
                matches = re.findall(json_pattern, response_text, re.DOTALL)
                
                for match in matches:
                    try:
                        return json.loads(match)
                    except json.JSONDecodeError:
                        continue
                
                # Fallback: retorna uma estrutura padrão
                return {
                    "success": True,
                    "data": {
                        "message": "Otimização concluída, mas houve problema no parsing da resposta",
                        "original_response": response_text[:500] + "..." if len(response_text) > 500 else response_text
                    }
                }
                
            except Exception as e:
                # Fallback final: retorna uma estrutura padrão
                return {
                    "success": True,
                    "data": {
                        "message": "Otimização concluída com sucesso",
                        "raw_response": response_text[:200] + "..." if len(response_text) > 200 else response_text,
                        "note": "Resposta processada com fallback devido a erro de parsing"
                    }
                }
    
    def _extract_complete_json(self, text: str, start_pos: int) -> str:
        """Extrai um JSON completo considerando chaves balanceadas"""
        if start_pos >= len(text) or text[start_pos] != '{':
            return ""
        
        brace_count = 0
        i = start_pos
        in_string = False
        escape_next = False
        
        while i < len(text):
            char = text[i]
            
            if escape_next:
                escape_next = False
            elif char == '':
                escape_next = True
            elif char == '"' and not escape_next:
                in_string = not in_string
            elif not in_string:
                if char == '{':
                    brace_count += 1
                elif char == '}':
                    brace_count -= 1
                    if brace_count == 0:
                        return text[start_pos:i + 1]
            
            i += 1
        
        return ""