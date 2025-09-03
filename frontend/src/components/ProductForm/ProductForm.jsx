import { useState, useEffect } from 'react';
import styles from './ProductForm.module.css';

const ProductForm = ({ productData: initialProductData, onProductDataChange }) => {
  const [productData, setProductData] = useState({
    generic_title: '',
    description: '',
    brand: '',
    model: '',
    attributes: {}
  });

  const [dynamicAttributes, setDynamicAttributes] = useState([]);

  // Sincroniza com os dados iniciais
  useEffect(() => {
    if (initialProductData) {
      setProductData(initialProductData);
    }
  }, [initialProductData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const updatedData = {
      ...productData,
      [name]: value
    };
    setProductData(updatedData);
    onProductDataChange(updatedData);
  };

  const addAttribute = () => {
    const newId = Date.now();
    setDynamicAttributes([
      ...dynamicAttributes,
      { id: newId, key: '', value: '' }
    ]);
  };

  const removeAttribute = (id) => {
    const updatedAttributes = dynamicAttributes.filter(attr => attr.id !== id);
    setDynamicAttributes(updatedAttributes);
    
    // Atualizar o objeto attributes no productData
    const attributesObject = {};
    updatedAttributes.forEach(attr => {
      if (attr.key && attr.value) {
        attributesObject[attr.key] = attr.value;
      }
    });
    
    const updatedData = {
      ...productData,
      attributes: attributesObject
    };
    setProductData(updatedData);
    onProductDataChange(updatedData);
  };

  const handleAttributeChange = (id, field, value) => {
    const updatedAttributes = dynamicAttributes.map(attr =>
      attr.id === id ? { ...attr, [field]: value } : attr
    );
    setDynamicAttributes(updatedAttributes);

    // Construir o objeto attributes
    const attributesObject = {};
    updatedAttributes.forEach(attr => {
      if (attr.key && attr.value) {
        attributesObject[attr.key] = attr.value;
      }
    });

    const updatedData = {
      ...productData,
      attributes: attributesObject
    };
    setProductData(updatedData);
    onProductDataChange(updatedData);
  };

  return (
    <div className={styles.formContainer}>
      <h2 className={styles.formTitle}>Dados do Produto</h2>
      
      <div className={styles.formGroup}>
        <label htmlFor="generic_title" className={styles.label}>
          Título Genérico *
        </label>
        <input
          type="text"
          id="generic_title"
          name="generic_title"
          value={productData.generic_title}
          onChange={handleInputChange}
          className={styles.input}
          placeholder="Ex: Smartphone Samsung Galaxy S23 Ultra 256GB"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="brand" className={styles.label}>
          Marca *
        </label>
        <input
          type="text"
          id="brand"
          name="brand"
          value={productData.brand}
          onChange={handleInputChange}
          className={styles.input}
          placeholder="Ex: Samsung"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="model" className={styles.label}>
          Modelo *
        </label>
        <input
          type="text"
          id="model"
          name="model"
          value={productData.model}
          onChange={handleInputChange}
          className={styles.input}
          placeholder="Ex: Galaxy S23 Ultra"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="description" className={styles.label}>
          Descrição Completa *
        </label>
        <textarea
          id="description"
          name="description"
          value={productData.description}
          onChange={handleInputChange}
          className={styles.textarea}
          placeholder="Descreva detalhadamente as características, especificações e benefícios do produto..."
          rows="4"
          required
        />
      </div>

      <div className={styles.attributesSection}>
        <div className={styles.attributesHeader}>
          <h3 className={styles.attributesTitle}>Atributos Adicionais</h3>
          <button
            type="button"
            onClick={addAttribute}
            className={styles.addButton}
          >
            + Adicionar Atributo
          </button>
        </div>

        {dynamicAttributes.map((attribute) => (
          <div key={attribute.id} className={styles.attributeRow}>
            <input
              type="text"
              placeholder="Chave (ex: cor, tamanho)"
              value={attribute.key}
              onChange={(e) => handleAttributeChange(attribute.id, 'key', e.target.value)}
              className={styles.attributeInput}
            />
            <input
              type="text"
              placeholder="Valor (ex: azul, 64GB)"
              value={attribute.value}
              onChange={(e) => handleAttributeChange(attribute.id, 'value', e.target.value)}
              className={styles.attributeInput}
            />
            <button
              type="button"
              onClick={() => removeAttribute(attribute.id)}
              className={styles.removeButton}
            >
              ✕
            </button>
          </div>
        ))}

        {dynamicAttributes.length === 0 && (
          <p className={styles.noAttributes}>
            Nenhum atributo adicionado. Clique em "Adicionar Atributo" para incluir características específicas.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductForm;
