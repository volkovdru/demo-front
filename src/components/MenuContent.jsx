import * as React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import Stack from '@mui/material/Stack';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import HelpRoundedIcon from '@mui/icons-material/HelpRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';

const mainListItems = [
  { text: 'Главная', icon: <HomeRoundedIcon />, path: '/' },
  { text: 'Профиль', icon: <PersonRoundedIcon />, path: '/profile' },
  {
    text: 'Справочники',
    icon: <AnalyticsRoundedIcon />,
    children: [
      { text: 'Города', path: '/dict/cities' },
      { text: 'Сотрудники', path: '/dict/employees' },
      { text: 'Группы', path: '/dict/groups' },
      { text: 'Смены', path: '/dict/shifts' },
      { text: 'Тест', path: '/dict/test' },
    ],
  },
  {
    text: 'СУРВ',
    icon: <PeopleRoundedIcon />,
    children: [
      { text: 'График смен', path: '/attendance' },
    ],
  }
];

const secondaryListItems = [
  {
    text: 'Настройки',
    icon: <SettingsRoundedIcon />,
    children: [
      { text: 'Общие', path: '/settings/general' },
      { text: 'Аккаунт', path: '/settings/account' },
      { text: 'Конфиденциальность', path: '/settings/privacy' },
    ],
  },
  { text: 'Справка', icon: <InfoRoundedIcon />, path: '/about' },
  { text: 'Обратная связь', icon: <HelpRoundedIcon />, path: '/feedback' },
];

function MenuItem({ item, location, navigate, openItems, setOpenItems }) {
  const hasChildren = item.children && item.children.length > 0;
  // Изменено: по умолчанию true для элементов с children
  const isOpen = openItems[item.text] !== undefined ? openItems[item.text] : (hasChildren ? true : false);
  const isSelected = location.pathname === item.path || 
    (hasChildren && item.children.some(child => location.pathname === child.path));

  const handleClick = () => {
    if (hasChildren) {
      // Если есть дочерние элементы, переключаем раскрытие
      setOpenItems(prev => ({
        ...prev,
        [item.text]: !prev[item.text],
      }));
    } else if (item.path) {
      // Если есть путь, переходим на страницу
      navigate(item.path);
    }
  };

  return (
    <>
      <ListItem disablePadding sx={{ display: 'block' }}>
        <ListItemButton
          selected={isSelected && !hasChildren}
          onClick={handleClick}
        >
          <ListItemIcon>{item.icon}</ListItemIcon>
          <ListItemText primary={item.text} />
          {hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>
      </ListItem>
      {hasChildren && (
        <Collapse in={isOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding dense sx={{ ml: 3, p: 0 }}>
            {item.children.map((child, childIndex) => (
              <ListItem key={childIndex} disablePadding sx={{ display: 'block' }}>
                <ListItemButton
                  selected={location.pathname === child.path}
                  onClick={() => navigate(child.path)}
                  sx={{ pl: 4 }}
                >
                  <ListItemText primary={child.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Collapse>
      )}
    </>
  );
}

export default function MenuContent() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Инициализируем все элементы с children как открытые по умолчанию
  const [openItems, setOpenItems] = React.useState(() => {
    const initialOpenItems = {};
    
    const initializeItems = (items) => {
      items.forEach(item => {
        if (item.children && item.children.length > 0) {
          initialOpenItems[item.text] = true;
        }
      });
    };

    initializeItems(mainListItems);
    initializeItems(secondaryListItems);
    
    return initialOpenItems;
  });

  // Автоматически раскрываем родительские элементы, если текущий путь совпадает с дочерним
  React.useEffect(() => {
    const newOpenItems = {};
    
    const checkItem = (items) => {
      items.forEach(item => {
        if (item.children) {
          const hasActiveChild = item.children.some(child => location.pathname === child.path);
          if (hasActiveChild) {
            newOpenItems[item.text] = true;
          }
        }
      });
    };

    checkItem(mainListItems);
    checkItem(secondaryListItems);
    
    setOpenItems(prev => ({ ...prev, ...newOpenItems }));
  }, [location.pathname]);

  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
      <List dense>
        {mainListItems.map((item, index) => (
          <MenuItem
            key={index}
            item={item}
            location={location}
            navigate={navigate}
            openItems={openItems}
            setOpenItems={setOpenItems}
          />
        ))}
      </List>
      <List dense>
        {secondaryListItems.map((item, index) => (
          <MenuItem
            key={index}
            item={item}
            location={location}
            navigate={navigate}
            openItems={openItems}
            setOpenItems={setOpenItems}
          />
        ))}
      </List>
    </Stack>
  );
}

