import React, { useState } from 'react';

const DocumentsPage = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [documents, setDocuments] = useState([]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage('');
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Выберите файл для загрузки');
      return;
    }

    setUploading(true);
    setMessage('');

    // Имитация загрузки в БД
    setTimeout(() => {
      const newDoc = {
        id: Date.now(),
        name: file.name,
        size: (file.size / 1024).toFixed(2),
        date: new Date().toLocaleString(),
        status: 'Загружен'
      };
      setDocuments([newDoc, ...documents]);
      setMessage(`✅ Документ "${file.name}" успешно загружен в базу знаний`);
      setFile(null);
      setUploading(false);
      
      // Сброс input
      const fileInput = document.getElementById('file-input');
      if (fileInput) fileInput.value = '';
    }, 1500);
  };

  const handleDelete = (id) => {
    setDocuments(documents.filter(doc => doc.id !== id));
    setMessage('🗑 Документ удалён');
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div className="documents-page">
      <div className="documents-header">
        <h2>База знаний</h2>
        <p>Загружайте PDF-документы с договорами и информацией о поставщиках. Они будут использоваться для поиска.</p>
      </div>

      <div className="upload-section">
        <div className="upload-area">
          <input
            id="file-input"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="file-input"
          />
          <label htmlFor="file-input" className="file-label">
            Выберите PDF файл
          </label>
          {file && <span className="file-name">{file.name}</span>}
          <button 
            className="upload-btn" 
            onClick={handleUpload} 
            disabled={uploading || !file}
          >
            {uploading ? ' Загрузка...' : ' Загрузить в базу'}
          </button>
        </div>
        {message && <div className="upload-message">{message}</div>}
      </div>

      <div className="documents-list">
        <h3>Загруженные документы</h3>
        {documents.length === 0 ? (
          <div className="empty-docs">
            <p>Нет загруженных документов</p>
            <p>Загрузите первый PDF-документ в базу знаний</p>
          </div>
        ) : (
          <table className="docs-table">
            <thead>
              <tr>
                <th>Название</th>
                <th>Размер (КБ)</th>
                <th>Дата загрузки</th>
                <th>Статус</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {documents.map(doc => (
                <tr key={doc.id}>
                  <td>📄 {doc.name}</td>
                  <td>{doc.size}</td>
                  <td>{doc.date}</td>
                  <td><span className="status-badge success">{doc.status}</span></td>
                  <td><button className="delete-btn" onClick={() => handleDelete(doc.id)}>🗑</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default DocumentsPage;