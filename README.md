# OmniSync Product Optimization API

API web desenvolvida com FastAPI para otimização de produtos para múltiplos marketplaces usando a API de Assistentes da OpenAI.

## 🚀 Funcionalidades

- **Endpoint único POST `/api/optimize`**: Recebe dados de produto e lista de marketplaces
- **Integração com OpenAI Assistants**: Utiliza a API de Assistentes para otimização inteligente
- **Validação robusta**: Schemas Pydantic para validação de entrada e saída
- **CORS habilitado**: Permite integração com frontends rodando em localhost
- **Tratamento de erros**: Gerenciamento completo de erros de comunicação com OpenAI
- **Documentação automática**: Swagger UI e ReDoc disponíveis

## 🛠️ Tecnologias

- **Python 3.9+**
- **FastAPI**: Framework web moderno e rápido
- **Pydantic**: Validação de dados
- **OpenAI**: Biblioteca oficial para integração com OpenAI
- **python-dotenv**: Gerenciamento de variáveis de ambiente
- **Uvicorn**: Servidor ASGI

## 📦 Instalação

1. **Clone o repositório e navegue até o diretório:**
   ```bash
   cd OmniSync
   ```

2. **Instale as dependências:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure as variáveis de ambiente:**
   ```bash
   cp .env.example .env
   ```
   
   Edite o arquivo `.env` e adicione suas chaves:
   ```env
   OPENAI_API_KEY=sua_chave_openai_aqui
   ASSISTANT_ID=seu_assistant_id_aqui
   ```

## 🚀 Execução

### Método 1: Usando o script run.py
```bash
python run.py
```

### Método 2: Usando uvicorn diretamente
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Método 3: Executando o main.py
```bash
python main.py
```

A API estará disponível em:
- **API**: http://localhost:8000
- **Documentação Swagger**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 📋 Endpoints

### GET `/`
Verificação básica de saúde da API.

### GET `/health`
Verificação detalhada de saúde com informações de configuração.

### POST `/api/optimize`
Endpoint principal para otimização de produtos.

#### Entrada (Request Body):
```json
{
  "product_data": {
    "generic_title": "Smartphone Samsung Galaxy S23",
    "description": "Smartphone com tela de 6.1 polegadas...",
    "brand": "Samsung",
    "model": "Galaxy S23",
    "attributes": {
      "color": "Preto",
      "storage": "128GB",
      "screen_size": "6.1 inches"
    }
  },
  "marketplaces": ["mercadolivre", "amazon", "shopee"]
}
```

#### Saída (Response):
```json
{
  "success": true,
  "data": {
    "mercadolivre": {
      "title": "Samsung Galaxy S23 128GB Preto - Tela 6.1''...",
      "description": "Descrição otimizada para MercadoLivre...",
      "keywords": ["smartphone", "samsung", "galaxy"]
    },
    "amazon": {
      "title": "Smartphone Samsung Galaxy S23...",
      "description": "Descrição otimizada para Amazon...",
      "bullet_points": ["Tela 6.1 polegadas", "128GB armazenamento"]
    }
  },
  "thread_id": "thread_abc123"
}
```

## 🔧 Configuração

### Variáveis de Ambiente

| Variável | Descrição | Obrigatória |
|----------|-----------|-------------|
| `OPENAI_API_KEY` | Chave da API OpenAI | Sim |
| `ASSISTANT_ID` | ID do Assistente OpenAI | Sim |
| `HOST` | Host da aplicação | Não (padrão: 0.0.0.0) |
| `PORT` | Porta da aplicação | Não (padrão: 8000) |
| `DEBUG` | Modo debug | Não (padrão: true) |

### CORS

Por padrão, a API permite requisições de:
- `http://localhost:3000`
- `http://localhost:3001`
- `http://localhost:8080`
- `http://127.0.0.1:3000`
- `http://127.0.0.1:3001`
- `http://127.0.0.1:8080`

## 🧪 Testando a API

### Usando curl:
```bash
curl -X POST "http://localhost:8000/api/optimize" \
     -H "Content-Type: application/json" \
     -d '{
       "product_data": {
         "generic_title": "Notebook Dell Inspiron",
         "description": "Notebook para trabalho e estudos",
         "brand": "Dell",
         "model": "Inspiron 15",
         "attributes": {"ram": "8GB", "storage": "256GB SSD"}
       },
       "marketplaces": ["amazon", "mercadolivre"]
     }'
```

### Usando Python requests:
```python
import requests

url = "http://localhost:8000/api/optimize"
data = {
    "product_data": {
        "generic_title": "Fone de Ouvido Bluetooth",
        "description": "Fone sem fio com cancelamento de ruído",
        "brand": "Sony",
        "model": "WH-1000XM4",
        "attributes": {"wireless": True, "noise_canceling": True}
    },
    "marketplaces": ["amazon", "shopee"]
}

response = requests.post(url, json=data)
print(response.json())
```

## 📁 Estrutura do Projeto

```
OmniSync/
├── main.py              # Aplicação FastAPI principal
├── models.py            # Modelos Pydantic
├── config.py            # Configurações da aplicação
├── openai_service.py    # Serviço de integração com OpenAI
├── run.py              # Script para executar a aplicação
├── requirements.txt     # Dependências Python
├── .env.example        # Exemplo de configuração
├── .env                # Configurações locais (não versionado)
└── README.md           # Documentação
```

## 🔍 Logs e Debugging

A aplicação gera logs detalhados das operações:
- Início de otimização
- Thread IDs criados
- Erros de comunicação com OpenAI
- Informações de saúde da API

## ⚠️ Tratamento de Erros

A API trata os seguintes tipos de erro:
- **400 Bad Request**: Dados de entrada inválidos
- **500 Internal Server Error**: Erros de comunicação com OpenAI
- **Configuração**: Chaves de API ausentes ou inválidas

## 🔒 Segurança

- Chaves de API gerenciadas via variáveis de ambiente
- Validação rigorosa de entrada com Pydantic
- CORS configurado para origens específicas
- Logs não expõem dados sensíveis

## 📈 Próximos Passos

- [ ] Cache de respostas para produtos similares
- [ ] Rate limiting
- [ ] Autenticação JWT
- [ ] Metrics e monitoring
- [ ] Testes automatizados
