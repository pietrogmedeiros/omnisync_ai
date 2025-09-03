import styles from './ResultCard.module.css';
import amazonLogo from '../../assets/amazon.png';
import mercadoLivreLogo from '../../assets/mercado_livre.png';
import shopeeLogo from '../../assets/shopee.png';

const ResultCard = ({ marketplaceName, title, description, justification, ...otherData }) => {
  const getMarketplaceData = (name) => {
    const marketplaces = {
      'mercadolivre': {
        color: '#FFE500',
        logo: mercadoLivreLogo,
        displayName: 'Mercado Livre'
      },
      'amazon': {
        color: '#FF9900',
        logo: amazonLogo,
        displayName: 'Amazon'
      },
      'shopee': {
        color: '#FB5533',
        logo: shopeeLogo,
        displayName: 'Shopee'
      }
    };
    return marketplaces[name.toLowerCase()] || {
      color: '#007bff',
      logo: null,
      displayName: name
    };
  };

  const marketplaceData = getMarketplaceData(marketplaceName);

  // Renderizar dados adicionais que possam vir da API
  const renderAdditionalData = () => {
    const excludeKeys = ['title', 'description', 'justification'];
    const additionalKeys = Object.keys(otherData || {}).filter(
      key => !excludeKeys.includes(key) && otherData[key]
    );

    if (additionalKeys.length === 0) return null;

    return (
      <div className={styles.additionalData}>
        <h4 className={styles.additionalTitle}>Informações Adicionais:</h4>
        {additionalKeys.map(key => (
          <div key={key} className={styles.additionalItem}>
            <strong className={styles.additionalKey}>
              {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}:
            </strong>
            <span className={styles.additionalValue}>
              {Array.isArray(otherData[key]) 
                ? otherData[key].join(', ') 
                : String(otherData[key])
              }
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={styles.resultCard}>
      <div 
        className={styles.cardHeader}
        style={{ backgroundColor: marketplaceData.color }}
      >
        <div className={styles.headerContent}>
          {marketplaceData.logo && (
            <img 
              src={marketplaceData.logo} 
              alt={`${marketplaceData.displayName} logo`}
              className={styles.marketplaceLogo}
            />
          )}
          <h3 className={styles.marketplaceTitle}>
            Resultado para {marketplaceData.displayName}
          </h3>
        </div>
      </div>

      <div className={styles.cardContent}>
        {title && (
          <div className={styles.titleSection}>
            <h4 className={styles.sectionTitle}>Título Otimizado:</h4>
            <p className={styles.optimizedTitle}>{title}</p>
          </div>
        )}

        {description && (
          <div className={styles.descriptionSection}>
            <h4 className={styles.sectionTitle}>Descrição Otimizada:</h4>
            <div className={styles.optimizedDescription}>
              {description}
            </div>
          </div>
        )}

        {renderAdditionalData()}

        {justification && (
          <div className={styles.justificationSection}>
            <h4 className={styles.sectionTitle}>Justificativa da IA:</h4>
            <div className={styles.justificationBox}>
              <div className={styles.justificationContent}>
                {justification}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultCard;
