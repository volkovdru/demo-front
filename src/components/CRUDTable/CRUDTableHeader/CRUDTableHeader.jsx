import React from 'react';
import { Grid, Typography, Paper, MenuItem, Box } from '@mui/material';
import MenuIconButton from './MenuIconButton';
import { useMenuState } from './hooks/useMenuState';
import { menuConfig, menuOrder } from './config/menuConfig';
import { actionHandlerMap } from './handlers/actionHandlers';
import ColumnMenu from './ColumnMenu/ColumnMenu';

/**
 * Компонент заголовка таблицы с меню действий
 */
const CRUDTableHeader = ({
    columns = [],
    columnVisibility = {},
    onToggleColumn,
    onResetColumns,
    isColumnSettingsChanged = false,
    allColumnsHidden = false,
}) => {
    const { openMenuId, handleMenuToggle, handleMenuClose } = useMenuState();

    /**
     * Рендерит элемент меню действий
     */
    const renderMenuButton = (menuKey) => {
        const config = menuConfig[menuKey];
        if (!config) return null;

        const Icon = config.icon;
        const actionHandler = actionHandlerMap[menuKey];

        // Специальная обработка меню колонок
        if (menuKey === 'column') {
            return (
                <MenuIconButton
                    key={config.id}
                    icon={Icon}
                    tooltipTitle={config.tooltipTitle}
                    tooltipPlacement="left"
                    menuId={config.id}
                    ariaLabel={config.ariaLabel}
                    open={openMenuId === config.id}
                    onToggle={handleMenuToggle(config.id)}
                    onClose={handleMenuClose}
                    preventAutoClose={true}
                    showBadge={isColumnSettingsChanged}
                    badgeColor={allColumnsHidden ? 'error' : 'primary'}
                >
                    <ColumnMenu
                        columns={columns}
                        columnVisibility={columnVisibility}
                        onToggleColumn={onToggleColumn}
                        onReset={onResetColumns}
                        onClose={handleMenuClose}
                    />
                </MenuIconButton>
            );
        }

        // Обычные меню
        return (
            <MenuIconButton
                key={config.id}
                icon={Icon}
                tooltipTitle={config.tooltipTitle}
                tooltipPlacement="left"
                menuId={config.id}
                ariaLabel={config.ariaLabel}
                open={openMenuId === config.id}
                onToggle={handleMenuToggle(config.id)}
                onClose={handleMenuClose}
            >
                {config.items.map((item) => (
                    <MenuItem
                        key={item.id}
                        onClick={actionHandler(item.action)}
                    >
                        {item.label}
                    </MenuItem>
                ))}
            </MenuIconButton>
        );
    };

    return (
        <Grid size={12}>
            <Paper sx={{ minHeight: 'unset', p: 1 }}>
                <Typography 
                    variant="h6"

                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        minHeight: 'unset',
                    }}
                >
                    Заголовок таблицы
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                        {menuOrder.map((menuKey) => renderMenuButton(menuKey))}
                    </Box>
                </Typography>
            </Paper>
        </Grid>
    );
};

export default CRUDTableHeader;
