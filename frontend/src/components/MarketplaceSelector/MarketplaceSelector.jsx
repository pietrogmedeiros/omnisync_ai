import styles from './MarketplaceSelector.module.css';
import amazonLogo from '../../assets/amazon.png';
import mercadoLivreLogo from '../../assets/mercado_livre.png';
import shopeeLogo from '../../assets/shopee.png';

const MarketplaceSelector = ({ selectedMarketplaces, onMarketplaceChange }) => {
  const marketplaces = [
    { 
      id: 'mercadolivre', 
      name: 'Mercado Livre', 
      color: '#FFE500',
      logo: mercadoLivreLogo
    },
    { 
      id: 'amazon', 
      name: 'Amazon', 
      color: '#FF9900',
      logo: amazonLogo
    },
    { 
      id: 'shopee', 
      name: 'Shopee', 
      color: '#FB5533',
      logo: shopeeLogo
    }
  ];

  const handleCheckboxChange = (marketplaceId) => {
    console.log('Clicou no marketplace:', marketplaceId);
    console.log('onMarketplaceChange function:', onMarketplaceChange);
    
    let updatedSelection;
    
    if (selectedMarketplaces.includes(marketplaceId)) {
      updatedSelection = selectedMarketplaces.filter(id => id !== marketplaceId);
    } else {
      updatedSelection = [...selectedMarketplaces, marketplaceId];
    }
    
    if (onMarketplaceChange) {
      onMarketplaceChange(updatedSelection);
    }
  };

  return (
    <div className={styles.selectorContainer}>
      <h2 className={styles.selectorTitle}>Selecionar Marketplaces</h2>
      <p className={styles.selectorSubtitle}>
        Escolha os marketplaces onde você deseja otimizar seu produto:
      </p>
      
      <div className={styles.marketplacesGrid}>
        {marketplaces.map((marketplace) => (
          <div 
            key={marketplace.id} 
            className={`${styles.marketplaceOption} ${
              selectedMarketplaces.includes(marketplace.id) ? styles.selected : ''
            }`}
            onClick={() => handleCheckboxChange(marketplace.id)}
          >
            <input
              type="checkbox"
              checked={selectedMarketplaces.includes(marketplace.id)}
              readOnly
              className={styles.checkbox}
            />
            <div className={styles.marketplaceCard}>
              <div className={styles.marketplaceIcon}>
                <img 
                  src={marketplace.logo} 
                  alt={`${marketplace.name} logo`} 
                  className={styles.marketplaceLogo}
                />
              </div>
              <div className={styles.marketplaceInfo}>
                <span className={styles.marketplaceName}>
                  {marketplace.name}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedMarketplaces.length === 0 && (
        <div className={styles.noSelectionWarning}>
          ⚠️ Selecione pelo menos um marketplace para continuar
        </div>
      )}

      {selectedMarketplaces.length > 0 && (
        <div className={styles.selectionSummary}>
          ✅ {selectedMarketplaces.length} marketplace(s) selecionado(s)
        </div>
      )}
    </div>
  );
};

export default MarketplaceSelector;
