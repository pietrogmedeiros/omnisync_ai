# OmniSync AI - Sistema de Otimização de Produtos

## 🎯 Visão Geral

O OmniSync AI é uma aplicação web completa que utiliza inteligência artificial para otimizar produtos para múltiplos marketplaces. A aplicação oferece uma interface moderna com navegação por páginas e integração com OpenAI GPT.

## 🏗️ Arquitetura

### Frontend (React + Vite)
```
frontend/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Navigation/      # Barra de navegação
│   │   ├── ProductForm/     # Formulário de produto
│   │   ├── MarketplaceSelector/  # Seletor de marketplaces
│   │   ├── ResultsDisplay/  # Exibição de resultados
│   │   ├── ResultCard/      # Card de resultado individual
│   │   └── LoadingSpinner/  # Componente de loading
│   ├── pages/              # Páginas da aplicação
│   │   ├── Home.jsx        # Página inicial
│   │   ├── Optimize.jsx    # Página de otimização
│   │   └── About.jsx       # Página sobre
│   ├── assets/            # Recursos estáticos
│   │   ├── logo.png       # Logo da aplicação
│   │   └── fiveicon.png   # Favicon
│   ├── App.jsx           # Componente principal
│   └── App.css           # Estilos globais
```

### Backend (FastAPI + Python)
```
backend/
├── main.py              # Aplicação FastAPI principal
├── models.py            # Modelos de dados Pydantic
├── config.py            # Configurações e CORS
├── openai_service.py    # Integração com OpenAI
├── run.py              # Script de inicialização
├── requirements.txt    # Dependências Python
└── .env               # Variáveis de ambiente
```

## 🚀 Recursos Implementados

### ✅ **Navegação Multi-página**
- **Home**: Página inicial com apresentação dos recursos
- **Otimizar**: Interface principal para otimização de produtos
- **Sobre**: Informações sobre a plataforma e tecnologias

### ✅ **Interface Visual Aprimorada**
- Logo com contraste adequado (filtro branco na navegação)
- Logo posicionado no canto superior esquerdo
- Design responsivo para mobile e desktop
- Navegação moderna com efeitos hover
- Cards com animações suaves

### ✅ **Sistema de Otimização**
- Formulário completo de produtos
- Seleção múltipla de marketplaces
- Integração com OpenAI GPT
- Exibição de resultados otimizados
- Tratamento de erros e loading states

### ✅ **Marketplaces Suportados**
- Amazon
- Mercado Livre
- Shopee
- Magazine Luiza
- Americanas
- Casas Bahia

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Framework principal
- **Vite** - Build tool e dev server
- **CSS Modules** - Estilização modular
- **Axios** - Requisições HTTP

### Backend
- **FastAPI** - Framework web Python
- **OpenAI API** - Inteligência artificial
- **Pydantic** - Validação de dados
- **Uvicorn** - Servidor ASGI
- **Python 3.13** - Linguagem principal

## 🔧 Configuração e Execução

### Pré-requisitos
- Python 3.13+
- Node.js 18+
- Conta OpenAI com API Key
- Assistant ID configurado na OpenAI

### Backend
```bash
# 1. Navegue para a pasta do projeto
cd /Users/pietro_medeiros/Downloads/OmniSync

# 2. Ative o ambiente virtual
source .venv/bin/activate

# 3. Configure as variáveis de ambiente (.env)
OPENAI_API_KEY=sua_api_key_aqui
ASSISTANT_ID=seu_assistant_id_aqui

# 4. Execute o servidor
python run.py
```

### Frontend
```bash
# 1. Navegue para a pasta do frontend
cd /Users/pietro_medeiros/Downloads/OmniSync/frontend

# 2. Execute o servidor de desenvolvimento
npm run dev
```

## 🌐 URLs de Acesso

- **Frontend**: http://localhost:5174
- **Backend**: http://localhost:8050
- **API Docs**: http://localhost:8050/docs

## 📱 Recursos Visuais

### Logo e Branding
- Logo integrado na navegação com filtro de contraste
- Favicon personalizado configurado
- Paleta de cores consistente (azul gradient)
- Typography moderna e legível

### Responsividade
- Design mobile-first
- Breakpoints para tablet e desktop
- Navegação adaptativa
- Cards responsivos

### Animações
- Hover effects nos botões e cards
- Transições suaves entre estados
- Loading spinners animados
- Fade-in animations

## 🔍 Funcionalidades Detalhadas

### Página Home
- Apresentação da plataforma
- Grid de recursos principais
- Call-to-action para otimização
- Design hero section atrativo

### Página Otimizar
- Formulário completo de produtos
- Seleção múltipla de marketplaces
- Validação em tempo real
- Exibição de resultados lado a lado
- Estados de loading e erro

### Página Sobre
- Informações da missão
- Processo passo a passo
- Tecnologias utilizadas
- Marketplaces suportados

## 🚀 Próximos Passos

- [ ] Implementar sistema de autenticação
- [ ] Adicionar histórico de otimizações
- [ ] Exportação de resultados (PDF/Excel)
- [ ] Dashboard com métricas
- [ ] Integração com APIs dos marketplaces
- [ ] Sistema de templates personalizados

## 📞 Suporte

Para dúvidas ou suporte, consulte a documentação da API em `/docs` ou entre em contato com a equipe de desenvolvimento.

---

**OmniSync AI** - Otimização inteligente para o futuro do e-commerce 🚀
