# 🚀 Guia de Instalação e Configuração - OmniSync API

## ⚡ Início Rápido

### 1. Configurar Chaves da OpenAI

Antes de executar a API, você precisa configurar suas chaves da OpenAI:

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite o arquivo .env e adicione suas chaves
nano .env
```

No arquivo `.env`, adicione:
```env
OPENAI_API_KEY=sk-sua-chave-aqui
ASSISTANT_ID=asst_seu-assistant-id-aqui
```

### 2. Criar um Assistente OpenAI (Primeira vez)

Se você ainda não tem um assistente configurado:

```bash
# Execute o script de configuração
python setup_assistant.py
```

O script irá:
- Criar um assistente especializado em otimização de produtos
- Fornecer o ASSISTANT_ID para adicionar ao arquivo .env

### 3. Executar a API

Após configurar as chaves:

```bash
# Método 1: Script dedicado
python run.py

# Método 2: Uvicorn direto
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Método 3: Python main
python main.py
```

### 4. Testar a API

```bash
# Teste básico
python test_api.py

# Ou acesse a documentação
# http://localhost:8000/docs
```

## 🔧 Estrutura Final

```
OmniSync/
├── main.py              # 🚀 API FastAPI principal
├── models.py            # 📋 Schemas Pydantic
├── config.py            # ⚙️ Configurações
├── openai_service.py    # 🤖 Integração OpenAI
├── run.py              # 🎯 Script de execução
├── test_api.py         # 🧪 Testes da API
├── setup_assistant.py  # 🔧 Configurar assistente
├── requirements.txt    # 📦 Dependências
├── .env.example       # 📄 Exemplo configuração
├── .env               # 🔑 Configurações (criar)
├── .gitignore         # 🚫 Arquivos ignorados
└── README.md          # 📚 Documentação
```

## ✅ Checklist de Verificação

- [ ] Arquivo `.env` criado com chaves válidas
- [ ] Assistente OpenAI configurado
- [ ] Dependências instaladas (`pip install -r requirements.txt`)
- [ ] API executando (`python run.py`)
- [ ] Endpoint `/health` retornando 200
- [ ] Teste de otimização funcionando

## 🌐 Endpoints Disponíveis

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/` | GET | Health check básico |
| `/health` | GET | Health check detalhado |
| `/api/optimize` | POST | Otimização de produtos |
| `/docs` | GET | Documentação Swagger |
| `/redoc` | GET | Documentação ReDoc |

## 🎯 Exemplo de Uso

```python
import requests

# Dados do produto
data = {
    "product_data": {
        "generic_title": "iPhone 15 Pro 128GB",
        "description": "Smartphone Apple com chip A17 Pro",
        "brand": "Apple",
        "model": "iPhone 15 Pro",
        "attributes": {"storage": "128GB", "color": "Titanium Blue"}
    },
    "marketplaces": ["amazon", "mercadolivre", "shopee"]
}

# Requisição
response = requests.post("http://localhost:8000/api/optimize", json=data)
result = response.json()

print(f"Sucesso: {result['success']}")
print(f"Thread ID: {result['thread_id']}")
```

## 🚨 Solução de Problemas

### Erro: "OPENAI_API_KEY não encontrada"
- Verifique se o arquivo `.env` existe
- Confirme se a chave está correta no arquivo `.env`

### Erro: "ASSISTANT_ID não encontrado"
- Execute `python setup_assistant.py` para criar um assistente
- Adicione o ID retornado ao arquivo `.env`

### API não responde
- Verifique se está executando na porta correta (8000)
- Confirme se não há conflitos de porta
- Execute `python test_api.py` para diagnóstico

### Timeout na otimização
- Processo normal - OpenAI pode demorar 30-120 segundos
- Verifique logs da aplicação para detalhes

## 📞 Suporte

Para problemas técnicos:
1. Verifique os logs da aplicação
2. Execute o health check (`/health`)
3. Teste com dados simples primeiro
4. Verifique a documentação da OpenAI

---

**🎉 Pronto! Sua API de otimização de produtos está configurada e funcionando!**
