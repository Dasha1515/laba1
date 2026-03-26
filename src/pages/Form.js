import React from 'react';
import { useRef } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import { API_URL } from '../config';
import { getApiErrorMessage } from '../utils/getApiErrorMessage';
import { validateApplication } from '../utils/validateApplication';

const PRICES = { 'Справка': 200, 'Выписка': 350, 'Загранпаспорт': 5000, 'Смена паспорта': 3500, 'Регистрация': 1000 };

const Form = () => {
  const navigate = useNavigate();
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(formRef.current);
    const service = fd.get('serviceType');
    const data = {
      username: 'user', fullName: fd.get('fullName'), serviceType: service, status: 'подано',
      details: fd.get('details'), passportData: fd.get('passportData'), address: fd.get('address'), phone: fd.get('phone'),
      document: fd.get('document') || '', cost: PRICES[service] || 0, submissionDate: new Date().toISOString().split('T')[0], result: ''
    };
    const nextErrors = validateApplication(data, { mode: 'create' });
    setErrors(nextErrors);
    setApiError(null);
    if (Object.keys(nextErrors).length > 0) return;
    try {
      await axios.post(`${API_URL}/applications`, data, { headers: { 'Content-Type': 'application/json' } });
      alert('Создано!'); navigate('/');
    } catch (err) {
      setApiError(getApiErrorMessage(err, 'Не удалось создать заявку'));
    }
  };

  return (
    <div className="form-page">
      <header className="page-header"><button type="button" onClick={() => navigate('/')} className="btn-back">← Назад</button><h1>Новая заявка</h1></header>
      <form ref={formRef} onSubmit={handleSubmit} className="detail-form">
        {apiError && <div className="error-box">{apiError}</div>}
        <div className="form-row"><label>Услуга</label><select name="serviceType" required>
          <option value="">Выберите</option><option value="Справка">Справка (200 ₽)</option><option value="Выписка">Выписка (350 ₽)</option><option value="Загранпаспорт">Загранпаспорт</option><option value="Смена паспорта">Смена паспорта</option><option value="Регистрация">Регистрация</option>
        </select></div>
        {errors.serviceType && <div className="field-error">{errors.serviceType}</div>}
        <div className="form-row"><label>ФИО</label><input name="fullName" required placeholder="Иванов И.И." /></div>
        {errors.fullName && <div className="field-error">{errors.fullName}</div>}
        <div className="form-row"><label>Паспорт</label><input name="passportData" placeholder="4510 123456" /></div>
        {errors.passportData && <div className="field-error">{errors.passportData}</div>}
        <div className="form-row"><label>Адрес</label><input name="address" /></div>
        <div className="form-row"><label>Телефон</label><input name="phone" /></div>
        {errors.phone && <div className="field-error">{errors.phone}</div>}
        <div className="form-row"><label>Детали</label><textarea name="details" rows="3" /></div>
        <div className="form-row"><label>Документ</label><input name="document" placeholder="Название файла (например, pasport.pdf)" /></div>
        <div className="form-actions"><button type="submit" className="btn btn-primary">Сохранить</button><button type="button" onClick={() => navigate('/')}>Отмена</button></div>
      </form>
    </div>
  );
};

export default Form;
