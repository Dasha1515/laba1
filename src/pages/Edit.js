import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { API_URL } from '../config';
import { getApiErrorMessage } from '../utils/getApiErrorMessage';
import { validateApplication } from '../utils/validateApplication';

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const r = await axios.get(`${API_URL}/applications/${id}`);
        setApplication(r.data);
      } catch {
        setError('Не найдено');
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;
    const fd = new FormData(formRef.current);
    const data = {
      username: application?.username || 'user',
      fullName: fd.get('fullName'),
      serviceType: fd.get('serviceType'),
      status: fd.get('status'),
      details: fd.get('details'),
      passportData: fd.get('passportData'),
      address: fd.get('address'),
      phone: fd.get('phone'),
      cost: parseFloat(fd.get('cost')) || application?.cost || 0,
      submissionDate: application?.submissionDate || new Date().toISOString().split('T')[0],
      result: fd.get('result') || '',
      document: fd.get('document') || '',
    };
    const nextErrors = validateApplication(data, { mode: 'edit' });
    setErrors(nextErrors);
    setApiError(null);
    if (Object.keys(nextErrors).length > 0) return;
    try {
      await axios.put(`${API_URL}/applications/${id}`, data, { headers: { 'Content-Type': 'application/json' } });
      alert('Сохранено!');
      navigate(`/detail/${id}`);
    } catch (err) {
      setApiError(getApiErrorMessage(err, 'Не удалось сохранить изменения'));
    }
  };

  if (loading) return <div className="detail"><div className="spinner"></div></div>;
  if (error || !application) {
    return (
      <div className="detail">
        <div className="error-box">{error}</div>
        <button type="button" onClick={() => navigate('/')}>Назад</button>
      </div>
    );
  }

  return (
    <div className="detail">
      <header className="page-header">
        <button type="button" onClick={() => navigate(`/detail/${id}`)} className="btn-back">← К просмотру</button>
        <h1>Редактирование заявки №{application.id}</h1>
      </header>
      <form ref={formRef} onSubmit={handleSubmit} className="detail-form">
        {apiError && <div className="error-box">{apiError}</div>}
        <div className="form-row">
          <label>Услуга</label>
          <select name="serviceType" defaultValue={application.serviceType} required>
            <option>Справка</option>
            <option>Выписка</option>
            <option>Загранпаспорт</option>
            <option>Смена паспорта</option>
            <option>Регистрация</option>
            <option>Налоговый вычет</option>
          </select>
        </div>
        {errors.serviceType && <div className="field-error">{errors.serviceType}</div>}
        <div className="form-row"><label>ФИО</label><input name="fullName" defaultValue={application.fullName} required /></div>
        {errors.fullName && <div className="field-error">{errors.fullName}</div>}
        <div className="form-row"><label>Паспорт</label><input name="passportData" defaultValue={application.passportData} /></div>
        {errors.passportData && <div className="field-error">{errors.passportData}</div>}
        <div className="form-row"><label>Адрес</label><input name="address" defaultValue={application.address} /></div>
        <div className="form-row"><label>Телефон</label><input name="phone" defaultValue={application.phone} /></div>
        {errors.phone && <div className="field-error">{errors.phone}</div>}
        <div className="form-row"><label>Детали</label><textarea name="details" rows="3" defaultValue={application.details} /></div>
        <div className="form-row">
          <label>Статус</label>
          <select name="status" defaultValue={application.status}>
            <option>подано</option>
            <option>в обработке</option>
            <option>выполнено</option>
          </select>
        </div>
        {errors.status && <div className="field-error">{errors.status}</div>}
        <div className="form-row"><label>Стоимость</label><input type="number" name="cost" defaultValue={application.cost} step="0.01" /></div>
        {errors.cost && <div className="field-error">{errors.cost}</div>}
        <div className="form-row"><label>Результат</label><textarea name="result" rows="2" defaultValue={application.result} /></div>
        <div className="form-row"><label>Документ</label><input name="document" defaultValue={application.document} placeholder="Название прикреплённого файла" /></div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Сохранить</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate(`/detail/${id}`)}>Отмена</button>
        </div>
      </form>
    </div>
  );
};

export default Edit;
