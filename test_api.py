"""
Script de teste para a API OmniSync.
Demonstra como fazer requisições para o endpoint de otimização.
"""

import json
import requests
from typing import Dict, Any


def test_api_health(base_url: str = "http://localhost:8000") -> None:
    """
    Testa o endpoint de saúde da API.
    """
    print("🔍 Testando saúde da API...")
    
    try:
        response = requests.get(f"{base_url}/health")
        
        if response.status_code == 200:
            data = response.json()
            print("✅ API está saudável!")
            print(f"   Status: {data.get('status')}")
            print(f"   OpenAI configurada: {data.get('config', {}).get('openai_configured')}")
            print(f"   Assistant configurado: {data.get('config', {}).get('assistant_configured')}")
        else:
            print(f"❌ Erro na verificação de saúde: {response.status_code}")
            print(f"   Resposta: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Não foi possível conectar à API. Certifique-se de que ela está rodando.")
    except Exception as e:
        print(f"❌ Erro inesperado: {str(e)}")


def test_product_optimization(base_url: str = "http://localhost:8000") -> None:
    """
    Testa o endpoint de otimização de produtos.
    """
    print("\n🚀 Testando otimização de produto...")
    
    # Dados de exemplo para teste
    test_data = {
        "product_data": {
            "generic_title": "Smartphone Samsung Galaxy S23 Ultra 256GB",
            "description": "Smartphone premium com câmera profissional de 200MP, tela Dynamic AMOLED 2X de 6.8 polegadas, processador Snapdragon 8 Gen 2, bateria de 5000mAh e S Pen integrada.",
            "brand": "Samsung",
            "model": "Galaxy S23 Ultra",
            "attributes": {
                "storage": "256GB",
                "ram": "12GB",
                "camera": "200MP",
                "screen_size": "6.8 inches",
                "battery": "5000mAh",
                "color": "Phantom Black",
                "has_spen": True,
                "5g_compatible": True
            }
        },
        "marketplaces": ["mercadolivre", "amazon", "shopee"]
    }
    
    try:
        print("📤 Enviando requisição...")
        print(f"   Produto: {test_data['product_data']['generic_title']}")
        print(f"   Marketplaces: {', '.join(test_data['marketplaces'])}")
        
        response = requests.post(
            f"{base_url}/api/optimize",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=120  # Timeout de 2 minutos
        )
        
        if response.status_code == 200:
            result = response.json()
            print("✅ Otimização concluída com sucesso!")
            print(f"   Thread ID: {result.get('thread_id')}")
            
            # Exibe os dados otimizados
            optimization_data = result.get('data', {})
            if optimization_data:
                print("\n📊 Dados otimizados:")
                for marketplace, data in optimization_data.items():
                    print(f"\n   🏪 {marketplace.upper()}:")
                    if isinstance(data, dict):
                        for key, value in data.items():
                            if isinstance(value, str) and len(value) > 100:
                                print(f"      {key}: {value[:100]}...")
                            else:
                                print(f"      {key}: {value}")
                    else:
                        print(f"      {data}")
            else:
                print("⚠️ Nenhum dado de otimização retornado.")
                
        else:
            print(f"❌ Erro na otimização: {response.status_code}")
            try:
                error_data = response.json()
                print(f"   Erro: {error_data.get('error', 'Erro desconhecido')}")
                if 'details' in error_data:
                    print(f"   Detalhes: {error_data['details']}")
            except:
                print(f"   Resposta: {response.text}")
                
    except requests.exceptions.Timeout:
        print("❌ Timeout na requisição. A otimização pode demorar alguns minutos.")
    except requests.exceptions.ConnectionError:
        print("❌ Não foi possível conectar à API. Certifique-se de que ela está rodando.")
    except Exception as e:
        print(f"❌ Erro inesperado: {str(e)}")


def test_invalid_request(base_url: str = "http://localhost:8000") -> None:
    """
    Testa o comportamento da API com dados inválidos.
    """
    print("\n🧪 Testando validação de dados...")
    
    # Teste com dados inválidos (sem marketplaces)
    invalid_data = {
        "product_data": {
            "generic_title": "Produto Teste",
            "description": "Descrição teste",
            "brand": "Marca",
            "model": "Modelo"
        },
        "marketplaces": []  # Lista vazia (inválida)
    }
    
    try:
        response = requests.post(
            f"{base_url}/api/optimize",
            json=invalid_data,
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 400:
            print("✅ Validação funcionando! Dados inválidos rejeitados.")
            error_data = response.json()
            print(f"   Erro: {error_data.get('detail', 'Erro de validação')}")
        else:
            print(f"⚠️ Comportamento inesperado: {response.status_code}")
            
    except Exception as e:
        print(f"❌ Erro no teste de validação: {str(e)}")


def main():
    """
    Executa todos os testes.
    """
    print("🔧 Teste da API OmniSync Product Optimization")
    print("=" * 50)
    
    base_url = "http://localhost:8000"
    
    # Testa saúde da API
    test_api_health(base_url)
    
    # Testa otimização (apenas se a API estiver saudável)
    try:
        health_response = requests.get(f"{base_url}/health")
        if health_response.status_code == 200:
            health_data = health_response.json()
            config = health_data.get('config', {})
            
            if config.get('openai_configured') and config.get('assistant_configured'):
                test_product_optimization(base_url)
                test_invalid_request(base_url)
            else:
                print("\n⚠️ Pulando testes de otimização - OpenAI não configurada adequadamente")
                print("   Configure OPENAI_API_KEY e ASSISTANT_ID no arquivo .env")
        else:
            print("\n⚠️ Pulando testes - API não está saudável")
            
    except:
        print("\n⚠️ Pulando testes de otimização - não foi possível verificar configuração")
    
    print("\n✨ Testes concluídos!")


if __name__ == "__main__":
    main()
