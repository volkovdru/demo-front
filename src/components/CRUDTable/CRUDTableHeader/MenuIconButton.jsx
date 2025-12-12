import React from 'react';
import { IconButton, Tooltip, Popper, Grow, Paper, ClickAwayListener, MenuList, Badge } from '@mui/material';

const MenuIconButton = ({
    icon: Icon,
    tooltipTitle,
    tooltipPlacement = 'left',
    menuId,
    ariaLabel,
    children,
    open,
    onToggle,
    onClose,
    preventAutoClose = false,
    showBadge = false,
    badgeColor = 'primary',
}) => {
    const anchorRef = React.useRef(null);

    const handleToggle = () => {
        if (onToggle) {
            onToggle();
        }
    };

    const handleClose = (event) => {
        // Не закрываем, если клик на самой кнопке
        if (anchorRef.current && anchorRef.current.contains(event.target)) {
            return;
        }
        // Не закрываем, если клик на другой кнопке меню (имеет aria-haspopup="true")
        const target = event.target;
        const isMenuButton = target.closest && target.closest('[aria-haspopup="true"]');
        if (isMenuButton && isMenuButton !== anchorRef.current) {
            return;
        }
        if (onClose) {
            onClose();
        }
    };

    const handleListKeyDown = (event) => {
        if (event.key === 'Tab') {
            event.preventDefault();
            if (onClose) {
                onClose();
            }
        } else if (event.key === 'Escape') {
            if (onClose) {
                onClose();
            }
        }
    };

    const prevOpen = React.useRef(open);
    React.useEffect(() => {
        if (prevOpen.current === true && open === false && anchorRef.current) {
            anchorRef.current.focus();
        }
        prevOpen.current = open;
    }, [open]);

    return (
        <>
            <Tooltip
                title={tooltipTitle}
                placement={tooltipPlacement}
                arrow
                disableInteractive
                slotProps={{
                    popper: {
                        modifiers: [
                            {
                                name: 'offset',
                                options: {
                                    offset: [0, -20],
                                },
                            },
                        ],
                    },
                }}
            >
                <Badge
                    color={badgeColor}
                    variant="dot"
                    invisible={!showBadge}
                >
                    <IconButton
                        ref={anchorRef}
                        size="small"
                        aria-label={ariaLabel}
                        id={`${menuId}-button`}
                        aria-controls={open ? menuId : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? 'true' : undefined}
                        onMouseDown={(e) => {
                            e.preventDefault();
                            handleToggle();
                        }}
                    >
                        <Icon />
                    </IconButton>
                </Badge>
            </Tooltip>
            <Popper
                open={open}
                anchorEl={anchorRef.current}
                role={undefined}
                placement="bottom-end"
                transition
                disablePortal
                style={{ zIndex: 1300 }}
            >
                {({ TransitionProps, placement }) => (
                    <Grow
                        {...TransitionProps}
                        style={{
                            transformOrigin:
                                placement === 'bottom-end' ? 'right top' : 'right bottom',
                        }}
                    >
                        <Paper>
                            <ClickAwayListener onClickAway={handleClose}>
                                <MenuList
                                    autoFocusItem={open}
                                    id={menuId}
                                    aria-labelledby={`${menuId}-button`}
                                    onKeyDown={handleListKeyDown}
                                >
                                    {React.Children.map(children, (child) => {
                                        if (React.isValidElement(child)) {
                                            const originalOnClick = child.props.onClick;
                                            return React.cloneElement(child, {
                                                onClick: (event) => {
                                                    if (originalOnClick) {
                                                        originalOnClick(event);
                                                    }
                                                    // Закрываем меню только если не установлен preventAutoClose
                                                    // или если child имеет data-prevent-close="false"
                                                    const shouldClose = !preventAutoClose && 
                                                        child.props['data-prevent-close'] !== true;
                                                    if (shouldClose) {
                                                        handleClose(event);
                                                    }
                                                },
                                            });
                                        }
                                        return child;
                                    })}
                                </MenuList>
                            </ClickAwayListener>
                        </Paper>
                    </Grow>
                )}
            </Popper>
        </>
    );
};

export default MenuIconButton;
