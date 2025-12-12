import ViewColumnIcon from '@mui/icons-material/ViewColumn';
import FilterListIcon from '@mui/icons-material/FilterList';
import GetAppIcon from '@mui/icons-material/GetApp';
import EditIcon from '@mui/icons-material/Edit';

/**
 * Конфигурация меню действий таблицы
 */
export const menuConfig = {
  download: {
    id: 'download-menu',
    icon: GetAppIcon,
    tooltipTitle: 'Скачать',
    ariaLabel: 'скачать данные',
    items: [
      { id: 'csv', label: 'Скачать как CSV', action: 'csv' },
      { id: 'excel', label: 'Скачать как Excel', action: 'excel' },
      { id: 'pdf', label: 'Скачать как PDF', action: 'pdf' },
      { id: 'json', label: 'Скачать как JSON', action: 'json' },
    ],
  },
  filter: {
    id: 'filter-menu',
    icon: FilterListIcon,
    tooltipTitle: 'Фильтры',
    ariaLabel: 'настроить фильтры',
    items: [
      { id: 'apply', label: 'Применить фильтр', action: 'apply' },
      { id: 'clear', label: 'Очистить фильтры', action: 'clear' },
      { id: 'reset', label: 'Сбросить настройки', action: 'reset' },
    ],
  },
  edit: {
    id: 'edit-menu',
    icon: EditIcon,
    tooltipTitle: 'Редактировать',
    ariaLabel: 'редактировать данные',
    items: [
      { id: 'edit', label: 'Редактировать выбранное', action: 'edit' },
      { id: 'edit-all', label: 'Редактировать все', action: 'edit-all' },
    ],
  },
  column: {
    id: 'column-menu',
    icon: ViewColumnIcon,
    tooltipTitle: 'Настроить колонки',
    ariaLabel: 'настроить колонки',
    items: [], // Элементы генерируются динамически в ColumnMenu
  },
};

/**
 * Порядок отображения меню
 */
export const menuOrder = ['download', 'filter', 'edit', 'column'];
