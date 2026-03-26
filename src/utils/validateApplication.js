export function validateApplication(data, { mode } = { mode: 'create' }) {
  const errors = {};

  const fullName = (data.fullName ?? '').trim();
  if (!fullName) errors.fullName = 'ФИО обязательно';
  else if (fullName.length < 3) errors.fullName = 'ФИО слишком короткое (минимум 3 символа)';

  const serviceType = (data.serviceType ?? '').trim();
  if (!serviceType) errors.serviceType = 'Выберите услугу';

  const phone = (data.phone ?? '').trim();
  if (phone) {
    const ok = /^\+?\d{11,15}$/.test(phone.replace(/\s/g, ''));
    if (!ok) errors.phone = 'Телефон должен быть в формате +7XXXXXXXXXX (только цифры, можно +)';
  }

  const passportData = (data.passportData ?? '').trim();
  if (passportData) {
    const ok = /^[0-9\s-]{6,20}$/.test(passportData);
    if (!ok) errors.passportData = 'Паспорт: используйте только цифры/пробел/дефис';
  }

  const cost = Number.isFinite(Number(data.cost)) ? Number(data.cost) : 0;
  if (cost < 0) errors.cost = 'Стоимость не может быть отрицательной';

  if (mode === 'edit') {
    const status = (data.status ?? '').trim();
    if (!status) errors.status = 'Выберите статус';
  }

  return errors;
}

