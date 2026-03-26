import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import { API_URL } from '../config';
import { getApiErrorMessage } from '../utils/getApiErrorMessage';

const Home = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/applications`);
      setApplications(response.data);
      setError(null);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Ошибка загрузки списка заявок'));
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const deleteApplication = async (id) => {
    if (!window.confirm('Удалить?')) return;
    try {
      await axios.delete(`${API_URL}/applications/${id}`);
      setApplications((prev) => prev.filter((app) => app.id !== id));
    } catch (err) {
      alert(getApiErrorMessage(err, 'Не удалось удалить заявку'));
    }
  };

  if (loading) return <div className="home"><div className="spinner"></div><p>Загрузка...</p></div>;
  if (error) return <div className="home"><div className="error-box">{error}</div></div>;

  return (
    <div className="home">
      <header className="page-header">
        <h1>Заявки на электронные услуги</h1>
        <Link to="/add" className="btn btn-primary">+ Добавить</Link>
      </header>
      <div className="applications-grid">
        {applications.length === 0 ? (
          <p className="empty-state">Нет заявок. <Link to="/add">Создать</Link></p>
        ) : (
          applications.map(app => (
            <div key={app.id} className="application-card">
              <div className="card-header">
                <span className={`status-badge status-${app.status?.replace(/\s/g, '-')}`}>{app.status}</span>
                <span className="cost">{app.cost} ₽</span>
              </div>
              <h3><Link to={`/detail/${app.id}`}>{app.serviceType}</Link></h3>
              <p className="fullname">{app.fullName}</p>
              <p className="date">{app.submissionDate}</p>
              {app.document && <p className="document">📎 {app.document}</p>}
              <div className="card-actions">
                <Link to={`/detail/${app.id}`} className="btn btn-small">Подробнее</Link>
                <Link to={`/edit/${app.id}`} className="btn btn-small btn-secondary">Изменить</Link>
                <button type="button" className="btn btn-small btn-danger" onClick={() => deleteApplication(app.id)}>Удалить</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
