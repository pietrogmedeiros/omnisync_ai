import React, { useState } from 'react';
import axios from 'axios';
import ProductForm from '../components/ProductForm/ProductForm';
import MarketplaceSelector from '../components/MarketplaceSelector/MarketplaceSelector';
import ResultsDisplay from '../components/ResultsDisplay/ResultsDisplay';
import './Optimize.css';

const Optimize = () => {
  // Estados para gerenciar a otimização
  const [productData, setProductData] = useState({
    generic_title: 'iPhone 15 Pro Max 256GB',
    description: 'Smartphone Apple iPhone 15 Pro Max com 256GB de armazenamento, câmera profissional e chip A17 Pro.',
    brand: 'Apple',
    model: 'iPhone 15 Pro Max',
    attributes: {}
  });

  const [selectedMarketplaces, setSelectedMarketplaces] = useState([]);
  const [optimizationResults, setOptimizationResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // URL da API
  const API_BASE_URL = 'http://localhost:8050';

  // Função para atualizar dados do produto
  const handleProductDataChange = (newProductData) => {
    setProductData(newProductData);
  };

  // Função para atualizar marketplaces selecionados
  const handleMarketplacesChange = (marketplaces) => {
    setSelectedMarketplaces(marketplaces);
  };

  // Função para submeter o formulário
  const handleSubmit = async () => {
    console.log('=== DEBUG SUBMIT ===');
    console.log('productData:', productData);
    console.log('selectedMarketplaces:', selectedMarketplaces);
    
    // Validação básica
    if (!productData.generic_title || !productData.generic_title.trim()) {
      setError('Por favor, informe o título genérico do produto.');
      return;
    }

    if (!productData.description || !productData.description.trim()) {
      setError('Por favor, informe a descrição do produto.');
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
      console.log('Enviando dados para otimização:', {
        product_data: productData,
        marketplaces: selectedMarketplaces
      });

      const response = await axios.post(`${API_BASE_URL}/api/optimize`, {
        product_data: productData,
        marketplaces: selectedMarketplaces
      }, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 120000 // Timeout de 2 minutos
      });

      console.log('Resposta da API:', response.data);

      // Verificar se a resposta foi bem-sucedida
      if (response.data && response.data.success) {
        setOptimizationResults(response.data);
        console.log('✅ Otimização concluída com sucesso');
      } else {
        setError(response.data?.error || 'Erro desconhecido na otimização.');
        console.log('❌ Erro na resposta:', response.data);
      }

    } catch (err) {
      console.error('❌ Erro na requisição:', err);
      
      let errorMessage = 'Erro ao conectar com o servidor. ';
      
      if (err.code === 'ECONNREFUSED') {
        errorMessage += 'Verifique se o servidor backend está rodando na porta 8050.';
      } else if (err.response) {
        console.log('Resposta de erro do servidor:', err.response.data);
        errorMessage += `Status: ${err.response.status}. ${err.response.data?.error || err.response.data?.detail || 'Erro no servidor.'}`;
      } else if (err.request) {
        errorMessage += 'Não foi possível conectar com o servidor. Verifique sua conexão.';
      } else {
        errorMessage += err.message;
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="optimize-page">
      <div className="optimize-header">
        <h1>Otimização de Produtos</h1>
        <p>Insira os dados do seu produto e selecione os marketplaces para otimização</p>
      </div>

      <div className="optimize-content">
        <div className="optimize-form-section">
          <ProductForm 
            productData={productData}
            onProductDataChange={handleProductDataChange}
          />
          
          <MarketplaceSelector 
            selectedMarketplaces={selectedMarketplaces}
            onMarketplaceChange={handleMarketplacesChange}
          />

          {error && (
            <div className="error-message">
              <strong>Erro:</strong> {error}
            </div>
          )}

          <button 
            className="optimize-button"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? 'Otimizando...' : 'Otimizar Produto'}
          </button>
        </div>

        {(optimizationResults || isLoading) && (
          <div className="optimize-results-section">
            <ResultsDisplay 
              results={optimizationResults}
              isLoading={isLoading}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Optimize;
