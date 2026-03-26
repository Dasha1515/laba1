import React from 'react';
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

import { API_URL } from '../config';
import { getApiErrorMessage } from '../utils/getApiErrorMessage';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const r = await axios.get(`${API_URL}/applications/${id}`);
        setApplication(r.data);
      } catch (err) {
        setError(getApiErrorMessage(err, 'Не удалось загрузить заявку'));
      }
      setLoading(false);
    };
    load();
  }, [id]);

  useEffect(() => {
    if (!application) return;
    const prev = document.title;
    document.title = `Заявка №${application.id} — электронные услуги`;
    return () => {
      document.title = prev;
    };
  }, [application]);

  if (loading) return <div className="detail"><div className="spinner"></div></div>;
  if (error || !application) {
    return (
      <div className="detail">
        <div className="error-box">{error}</div>
        <button type="button" onClick={() => navigate('/')}>Назад к списку</button>
      </div>
    );
  }

  const Field = ({ label, value }) => (
    <div className="detail-field">
      <span className="detail-field-label">{label}</span>
      <span className="detail-field-value">{value !== undefined && value !== '' ? String(value) : '—'}</span>
    </div>
  );

  return (
    <div className="detail">
      <header className="page-header">
        <button type="button" onClick={() => navigate('/')} className="btn-back">← Назад</button>
        <h1>Заявка №{application.id}</h1>
      </header>

      <div className="detail-view detail-form">
        <div className="detail-view-actions">
          <Link to={`/edit/${application.id}`} className="btn btn-primary">Редактировать</Link>
        </div>

        <Field label="Услуга" value={application.serviceType} />
        <Field label="Статус" value={application.status} />
        <Field label="ФИО" value={application.fullName} />
        <Field label="Паспорт" value={application.passportData} />
        <Field label="Адрес" value={application.address} />
        <Field label="Телефон" value={application.phone} />
        <Field label="Детали заявки" value={application.details} />
        <Field label="Стоимость" value={application.cost != null ? `${application.cost} ₽` : ''} />
        <Field label="Дата подачи" value={application.submissionDate} />
        <Field label="Результат" value={application.result} />
        <Field label="Документ" value={application.document} />
      </div>
    </div>
  );
};

export default Detail;
