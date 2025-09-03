import React from 'react';
import { RocketIcon, TargetIcon, ChartIcon, LightningIcon } from '../components/Icons/Icons';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1 className="hero-title">Bem-vindo ao OmniSync AI</h1>
        <p className="hero-subtitle">
          Otimização inteligente de produtos para múltiplos marketplaces usando inteligência artificial
        </p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <RocketIcon size={48} color="#3498db" />
            </div>
            <h3>Otimização Inteligente</h3>
            <p>Use IA para otimizar títulos, descrições e atributos dos seus produtos</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <TargetIcon size={48} color="#3498db" />
            </div>
            <h3>Múltiplos Marketplaces</h3>
            <p>Adaptação automática para Amazon, Mercado Livre, Shopee e mais</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <ChartIcon size={48} color="#3498db" />
            </div>
            <h3>Análise Completa</h3>
            <p>Receba análises detalhadas e sugestões personalizadas</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <LightningIcon size={48} color="#3498db" />
            </div>
            <h3>Resultados Rápidos</h3>
            <p>Obtenha otimizações em segundos, não em horas</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
