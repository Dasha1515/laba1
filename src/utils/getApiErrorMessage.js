export function getApiErrorMessage(err, fallbackMessage = 'Ошибка запроса') {
  const status = err?.response?.status;
  const serverMsg =
    typeof err?.response?.data === 'string'
      ? err.response.data
      : err?.response?.data?.message;

  if (status === 400) return serverMsg || 'Некорректный запрос (400). Проверьте введённые данные.';
  if (status === 404) return serverMsg || 'Ресурс не найден (404).';
  if (status === 500) return serverMsg || 'Внутренняя ошибка сервера (500). Попробуйте позже.';

  if (status) return serverMsg || `Ошибка сервера (${status}).`;
  if (err?.request) return 'Не удалось связаться с сервером. Проверьте, что json-server запущен.';
  return serverMsg || err?.message || fallbackMessage;
}

