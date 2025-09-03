import React from 'react';
import amazonLogo from '../assets/amazon.png';
import mercadoLivreLogo from '../assets/mercado_livre.png';
import shopeeLogo from '../assets/shopee.png';
import { ShoppingIcon, TechIcon } from '../components/Icons/Icons';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>Sobre o OmniSync AI</h1>
        <p>Conheça nossa plataforma de otimização inteligente</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Nossa Missão</h2>
          <p>
            O OmniSync AI foi criado para revolucionar a forma como vendedores online otimizam seus produtos
            para diferentes marketplaces. Utilizamos inteligência artificial avançada para analisar e adaptar
            automaticamente títulos, descrições e atributos de produtos, garantindo máxima visibilidade e
            conversão em cada plataforma.
          </p>
        </section>

        <section className="about-section">
          <h2>Como Funciona</h2>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Insira os Dados</h3>
              <p>Forneça informações básicas sobre seu produto: título, descrição, marca e modelo.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Selecione Marketplaces</h3>
              <p>Escolha quais plataformas você deseja otimizar: Amazon, Mercado Livre, Shopee, etc.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>IA Processa</h3>
              <p>Nossa inteligência artificial analisa seu produto e gera otimizações personalizadas.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Receba Resultados</h3>
              <p>Obtenha títulos, descrições e análises otimizadas para cada marketplace.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Tecnologias</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <TechIcon size={24} color="#3498db" />
              <h4>OpenAI GPT</h4>
              <p>Utilizamos modelos de linguagem avançados para gerar conteúdo otimizado</p>
            </div>
            <div className="tech-item">
              <TechIcon size={24} color="#3498db" />
              <h4>FastAPI</h4>
              <p>Backend robusto e rápido para processamento das requisições</p>
            </div>
            <div className="tech-item">
              <TechIcon size={24} color="#3498db" />
              <h4>React</h4>
              <p>Interface moderna e responsiva para melhor experiência do usuário</p>
            </div>
            <div className="tech-item">
              <TechIcon size={24} color="#3498db" />
              <h4>Python</h4>
              <p>Linguagem poderosa para processamento de dados e integração com IA</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Marketplaces Suportados</h2>
          <div className="marketplaces-list">
            <div className="marketplace-item">
              <img src={amazonLogo} alt="Amazon" className="marketplace-logo" />
              <span>Amazon</span>
            </div>
            <div className="marketplace-item">
              <img src={mercadoLivreLogo} alt="Mercado Livre" className="marketplace-logo" />
              <span>Mercado Livre</span>
            </div>
            <div className="marketplace-item">
              <img src={shopeeLogo} alt="Shopee" className="marketplace-logo" />
              <span>Shopee</span>
            </div>
            <div className="marketplace-item">
              <ShoppingIcon size={32} color="#3498db" />
              <span>Magazine Luiza</span>
            </div>
            <div className="marketplace-item">
              <ShoppingIcon size={32} color="#3498db" />
              <span>Americanas</span>
            </div>
            <div className="marketplace-item">
              <ShoppingIcon size={32} color="#3498db" />
              <span>Casas Bahia</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
