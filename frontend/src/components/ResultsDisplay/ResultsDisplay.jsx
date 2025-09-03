import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import ResultCard from '../ResultCard/ResultCard';
import styles from './ResultsDisplay.module.css';

const ResultsDisplay = ({ isLoading, error, optimizationResults }) => {
  // Se está carregando, mostra o spinner
  if (isLoading) {
    return (
      <div className={styles.resultsContainer}>
        <LoadingSpinner />
      </div>
    );
  }

  // Se há erro, mostra a mensagem de erro
  if (error) {
    return (
      <div className={styles.resultsContainer}>
        <div className={styles.errorMessage}>
          <div className={styles.errorIcon}>⚠️</div>
          <h3 className={styles.errorTitle}>Erro na Otimização</h3>
          <p className={styles.errorText}>{error}</p>
          <button 
            className={styles.retryButton}
            onClick={() => window.location.reload()}
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  // Se há resultados de otimização, mostra os cards
  if (optimizationResults && optimizationResults.data) {
    const results = optimizationResults.data;
    const marketplaces = Object.keys(results);

    if (marketplaces.length === 0) {
      return (
        <div className={styles.resultsContainer}>
          <div className={styles.noResults}>
            <div className={styles.noResultsIcon}>📭</div>
            <h3 className={styles.noResultsTitle}>Nenhum resultado encontrado</h3>
            <p className={styles.noResultsText}>
              Não foram encontrados dados de otimização. Tente novamente com informações diferentes.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className={styles.resultsContainer}>
        <div className={styles.resultsHeader}>
          <h2 className={styles.resultsTitle}>Resultados da Otimização</h2>
          <p className={styles.resultsSubtitle}>
            Produto otimizado para {marketplaces.length} marketplace(s)
          </p>
          {optimizationResults.thread_id && (
            <p className={styles.threadInfo}>
              Thread ID: <code className={styles.threadId}>{optimizationResults.thread_id}</code>
            </p>
          )}
        </div>

        <div className={styles.resultsGrid}>
          {marketplaces.map((marketplace) => {
            const data = results[marketplace];
            return (
              <ResultCard
                key={marketplace}
                marketplaceName={marketplace}
                title={data.title}
                description={data.description}
                justification={data.justification}
                {...data} // Passa todos os outros dados que possam vir da API
              />
            );
          })}
        </div>

        <div className={styles.resultsFooter}>
          <p className={styles.footerText}>
            ✨ Otimização concluída com sucesso! Você pode agora usar estes dados otimizados em seus marketplaces.
          </p>
        </div>
      </div>
    );
  }

  // Estado inicial - nenhum resultado ainda
  return (
    <div className={styles.resultsContainer}>
      <div className={styles.initialState}>
        <div className={styles.initialIcon}>🚀</div>
        <h3 className={styles.initialTitle}>Pronto para Otimizar</h3>
        <p className={styles.initialText}>
          Preencha os dados do produto, selecione os marketplaces e clique em "Otimizar Produto" para começar.
        </p>
      </div>
    </div>
  );
};

export default ResultsDisplay;
