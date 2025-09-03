"""
Script para configurar um Assistente OpenAI para otimização de produtos.
Este script ajuda a criar um assistente com as instruções adequadas.
"""

import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()


def create_product_optimization_assistant():
    """
    Cria um assistente OpenAI especializado em otimização de produtos para marketplaces.
    """
    client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    # Instruções detalhadas para o assistente
    instructions = """
    Você é um especialista em otimização de produtos para marketplaces brasileiros e internacionais.
    
    Sua função é receber dados de produtos e otimizá-los para diferentes marketplaces, seguindo as melhores práticas de cada plataforma.
    
    ENTRADA: Você receberá um JSON com:
    - product_data: dados do produto (título, descrição, marca, modelo, atributos)
    - marketplaces: lista de marketplaces para otimização
    
    SAÍDA: Retorne SEMPRE um JSON estruturado com otimizações específicas para cada marketplace.
    
    DIRETRIZES POR MARKETPLACE:
    
    MERCADOLIVRE:
    - Título: máximo 60 caracteres, inclua marca, modelo e principais características
    - Descrição: formato HTML permitido, destaque benefícios e especificações
    - Palavras-chave: use termos que brasileiros pesquisam
    - Preços: considere frete grátis como diferencial
    
    AMAZON:
    - Título: máximo 200 caracteres, seja descritivo mas conciso
    - Bullet points: 5 pontos principais com benefícios claros
    - Descrição: foque em funcionalidades e especificações técnicas
    - Keywords: inclua termos de busca relevantes
    
    SHOPEE:
    - Título: atrativo e com emojis quando apropriado
    - Descrição: linguagem mais casual e próxima do consumidor
    - Hashtags: use hashtags relevantes
    - Promoções: destaque ofertas e descontos
    
    FORMATO DE RESPOSTA:
    {
      "mercadolivre": {
        "title": "título otimizado",
        "description": "descrição HTML",
        "keywords": ["palavra1", "palavra2"],
        "category_suggestions": ["categoria1"]
      },
      "amazon": {
        "title": "título otimizado",
        "bullet_points": ["ponto 1", "ponto 2"],
        "description": "descrição detalhada",
        "keywords": ["keyword1", "keyword2"]
      },
      "shopee": {
        "title": "título com emojis 📱",
        "description": "descrição casual",
        "hashtags": ["#smartphone", "#oferta"],
        "promotional_text": "texto promocional"
      }
    }
    
    IMPORTANTE:
    - Adapte o tom e linguagem para cada marketplace
    - Considere o público-alvo brasileiro
    - Use SEO adequado para cada plataforma
    - Mantenha consistência com a marca e produto
    - SEMPRE retorne um JSON válido
    """
    
    try:
        assistant = client.beta.assistants.create(
            name="Product Optimizer",
            instructions=instructions,
            model="gpt-4-1106-preview",
            tools=[]
        )
        
        print(f"✅ Assistente criado com sucesso!")
        print(f"🆔 Assistant ID: {assistant.id}")
        print(f"📝 Nome: {assistant.name}")
        print(f"🤖 Modelo: {assistant.model}")
        
        print(f"\n📋 Adicione esta linha ao seu arquivo .env:")
        print(f"ASSISTANT_ID={assistant.id}")
        
        return assistant.id
        
    except Exception as e:
        print(f"❌ Erro ao criar assistente: {str(e)}")
        return None


def list_assistants():
    """
    Lista todos os assistentes da conta.
    """
    client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    try:
        assistants = client.beta.assistants.list()
        
        print("📋 Assistentes disponíveis:")
        print("-" * 50)
        
        for assistant in assistants.data:
            print(f"🆔 ID: {assistant.id}")
            print(f"📝 Nome: {assistant.name}")
            print(f"🤖 Modelo: {assistant.model}")
            print(f"📅 Criado: {assistant.created_at}")
            print("-" * 50)
            
    except Exception as e:
        print(f"❌ Erro ao listar assistentes: {str(e)}")


def main():
    """
    Menu principal para configuração do assistente.
    """
    print("🔧 Configurador de Assistente OpenAI - OmniSync")
    print("=" * 50)
    
    if not os.getenv("OPENAI_API_KEY"):
        print("❌ OPENAI_API_KEY não encontrada!")
        print("   Configure sua chave de API no arquivo .env")
        return
    
    while True:
        print("\nEscolha uma opção:")
        print("1. Criar novo assistente de otimização")
        print("2. Listar assistentes existentes")
        print("3. Sair")
        
        choice = input("\nOpção: ").strip()
        
        if choice == "1":
            create_product_optimization_assistant()
        elif choice == "2":
            list_assistants()
        elif choice == "3":
            print("👋 Até logo!")
            break
        else:
            print("❌ Opção inválida!")


if __name__ == "__main__":
    main()
