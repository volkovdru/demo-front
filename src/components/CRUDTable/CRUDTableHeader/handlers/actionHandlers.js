/**
 * Обработчики действий для меню таблицы
 */

export const createActionHandler = (actionType, action) => {
  return () => {
    console.log(`${actionType} action:`, action);
    // Здесь будет логика для действий
  };
};

export const handleFilterAction = (action) => {
  return createActionHandler('Filter', action);
};

export const handleDownloadAction = (action) => {
  return createActionHandler('Download', action);
};

export const handleEditAction = (action) => {
  return createActionHandler('Edit', action);
};

/**
 * Маппинг типов действий на обработчики
 */
export const actionHandlerMap = {
  download: handleDownloadAction,
  filter: handleFilterAction,
  edit: handleEditAction,
};
