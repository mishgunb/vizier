import React, { useState } from 'react';

// Мок-данные поставщиков
const mockSuppliers = [
  {
    id: 1,
    name: "Факиры на праздник в Екатеринбурге",
    description: "Цирковые артисты, фокусники на праздник — поставщики товаров и услуг. Цирковые артисты, фокусники на праздник — от 3.000 руб.",
    price: "от 3 000 ₽",
    phone: "+7 (775) 211-67-44",
    email: "не указан",
    website: "https://profi.ru/goo-ekt/artist/circus/fire-eaters/"
  },
  {
    id: 2,
    name: "Цирковые артисты, фокусники на праздник",
    description: "Профессиональные артисты для мероприятий: фокусники, факиры, иллюзионисты. Выступление на любой праздник. Работаем с 2015 года.",
    price: "от 5 000 ₽",
    phone: "+7 (985) 877-34-89",
    email: "info@artist-show.ru",
    website: "https://artist-show.ru"
  },
  {
    id: 3,
    name: "Шоу-программа «Огненное шоу»",
    description: "Факиры, огненное шоу, световое представление. Индивидуальная программа под ваш праздник. Работаем по всей России.",
    price: "от 10 000 ₽",
    phone: "+7 (916) 123-45-67",
    email: "fire@show.ru",
    website: "https://fire-show.ru"
  }
];

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  const handleSearch = () => {
    if (!query.trim()) {
      setError('Введите запрос для поиска');
      return;
    }

    setIsSearching(true);
    setError(null);
    setResults([]);

    setTimeout(() => {
      const filtered = mockSuppliers.filter(supplier =>
        supplier.name.toLowerCase().includes(query.toLowerCase()) ||
        supplier.description.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setIsSearching(false);
      
      if (filtered.length === 0) {
        setError('Ничего не найдено. Попробуйте изменить запрос.');
      }
    }, 7000);
  };

  return (
    <>
      <div className="search-wrap">
        <div className="search-row">
          <input
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Введите запрос для поиска (например: факиры, фокусники, огненное шоу...)"
          />
          <button className="search-btn" onClick={handleSearch} disabled={isSearching}>
            {isSearching ? 'Поиск...' : '🔍 Поиск'}
          </button>
        </div>
      </div>

      {isSearching && (
        <div className="searching-overlay">
          <div className="searching-card">
            <div className="searching-spinner"></div>
            <div className="searching-text">
              <h3>Выполняется поиск</h3>
              <p>Ищем лучших поставщиков по вашему запросу...</p>
              <div className="searching-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="main">
        {error && (
          <div className="error-card">
            ⚠️ {error}
          </div>
        )}

        <div className="cards-grid">
          {results.map((supplier) => (
            <div className="supplier-card" key={supplier.id}>
              <div className="card-name">{supplier.name}</div>
              <div className="card-description">{supplier.description}</div>
              <div className="card-price">
                {supplier.price} <span>за час</span>
              </div>
              <div className="card-contacts">
                {supplier.phone && (
                  <div className="contact-phone">
                    {supplier.phone}
                  </div>
                )}
                {supplier.email && supplier.email !== "не указан" && (
                  <div className="contact-email">
                    {supplier.email}
                  </div>
                )}
                {supplier.website && (
                  <div className="contact-website">
                    <a href={supplier.website} target="_blank" rel="noopener noreferrer">
                      {supplier.website.length > 40 ? supplier.website.substring(0, 40) + '...' : supplier.website}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {!isSearching && results.length === 0 && !error && !query && (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>Начните поиск</h3>
            <p>Введите запрос, чтобы найти поставщиков</p>
          </div>
        )}
      </div>
    </>
  );
};

export default SearchPage;