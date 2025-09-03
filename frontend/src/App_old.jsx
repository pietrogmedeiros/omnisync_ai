import { useState } from 'react';
import Navigation from './components/Navigation/Navigation';
import Home from './pages/Home';
import Optimize from './pages/Optimize';
import About from './pages/About';
import './App.css';

function App() {
  // Estados para gerenciar a aplicação
  const [productData, setProductData] = useState({
    generic_title: '',
    description: '',
    brand: '',
    model: '',
    attributes: {}
  });

  const [selectedMarketplaces, setSelectedMarketplaces] = useState([]);
  const [optimizationResults, setOptimizationResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // URL da API - ajuste a porta conforme necessário
  const API_BASE_URL = 'http://localhost:8050';

  // Função para atualizar dados do produto
  const handleProductDataChange = (newProductData) => {
    setProductData(newProductData);
  };

  // Função para atualizar marketplaces selecionados
  const handleMarketplaceChange = (newSelectedMarketplaces) => {
    setSelectedMarketplaces(newSelectedMarketplaces);
  };

  // Função principal de submissão
  const handleOptimizeSubmit = async (e) => {
    e.preventDefault();

    // Validações básicas
    if (!productData.generic_title || !productData.description || !productData.brand || !productData.model) {
      setError('Por favor, preencha todos os campos obrigatórios do produto.');
      return;
    }

    if (selectedMarketplaces.length === 0) {
      setError('Por favor, selecione pelo menos um marketplace.');
      return;
    }

    // Limpar estados anteriores
    setIsLoading(true);
    setError('');
    setOptimizationResults(null);

    try {
      // Construir payload exatamente como esperado pela API
      const payload = {
        product_data: {
          generic_title: productData.generic_title,
          description: productData.description,
          brand: productData.brand,
          model: productData.model,
          attributes: productData.attributes || {}
        },
        marketplaces: selectedMarketplaces
      };

      console.log('Enviando payload:', payload);

      // Fazer requisição para a API
      const response = await axios.post(`${API_BASE_URL}/api/optimize`, payload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 120000 // Timeout de 2 minutos
      });

      console.log('Resposta da API:', response.data);

      // Verificar se a resposta foi bem-sucedida
      if (response.data.success) {
        setOptimizationResults(response.data);
      } else {
        setError(response.data.error || 'Erro desconhecido na otimização.');
      }

    } catch (err) {
      console.error('Erro na requisição:', err);
      
      // Tratar diferentes tipos de erro
      if (err.code === 'ECONNABORTED') {
        setError('Timeout na requisição. A otimização está demorando mais que o esperado. Tente novamente.');
      } else if (err.response) {
        // Erro da API
        const errorMessage = err.response.data?.error || err.response.data?.detail || 'Erro no servidor.';
        setError(`Erro ${err.response.status}: ${errorMessage}`);
      } else if (err.request) {
        // Erro de rede
        setError('Não foi possível conectar com a API. Verifique se o servidor está rodando.');
      } else {
        // Outros erros
        setError('Falha ao otimizar. Tente novamente.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Função para limpar todos os dados
  const handleClearAll = () => {
    setProductData({
      generic_title: '',
      description: '',
      brand: '',
      model: '',
      attributes: {}
    });
    setSelectedMarketplaces([]);
    setOptimizationResults(null);
    setError('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <img 
            src={logoUrl} 
            alt="OmniSync Logo" 
            className="app-logo"
          />
          <div className="header-text">
            <h1 className="app-title">OmniSync AI</h1>
            <p className="app-subtitle">
              Otimização inteligente de produtos para múltiplos marketplaces
            </p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <form onSubmit={handleOptimizeSubmit} className="optimization-form">
          {/* Formulário de dados do produto */}
          <ProductForm onProductDataChange={handleProductDataChange} />

          {/* Seletor de marketplaces */}
          <MarketplaceSelector 
            selectedMarketplaces={selectedMarketplaces}
            onMarketplaceChange={handleMarketplaceChange}
          />

          {/* Botões de ação */}
          <div className="form-actions">
            <button
              type="button"
              onClick={handleClearAll}
              className="btn btn-secondary"
              disabled={isLoading}
            >
              Limpar Tudo
            </button>
            
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading || selectedMarketplaces.length === 0}
            >
              {isLoading ? 'Otimizando...' : 'Otimizar Produto'}
            </button>
          </div>
        </form>

        {/* Área de resultados */}
        <ResultsDisplay 
          isLoading={isLoading}
          error={error}
          optimizationResults={optimizationResults}
        />
      </main>

      <footer className="app-footer">
        <p>
          Desenvolvido com ❤️ usando React + FastAPI + OpenAI
        </p>
      </footer>
    </div>
  );
}

export default App;
