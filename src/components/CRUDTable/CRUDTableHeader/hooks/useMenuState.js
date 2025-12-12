import { useState, useCallback } from 'react';

/**
 * Хук для управления состоянием меню
 * @returns {Object} Объект с состоянием и методами управления меню
 */
export const useMenuState = () => {
  const [openMenuId, setOpenMenuId] = useState(null);

  const handleMenuToggle = useCallback((menuId) => () => {
    setOpenMenuId((prev) => (prev === menuId ? null : menuId));
  }, []);

  const handleMenuClose = useCallback(() => {
    setOpenMenuId(null);
  }, []);

  return {
    openMenuId,
    handleMenuToggle,
    handleMenuClose,
  };
};
