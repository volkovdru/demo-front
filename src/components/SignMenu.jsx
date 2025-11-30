import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';

const SignMenu = () => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    return (
        <>
            {!isAuthenticated && (
                <>
                    <Button onClick={() => navigate('/signup')} size="small" color="primary" >
                        Регистрация
                    </Button>
                    <Button onClick={() => navigate('/login')} size="small" color="primary" >
                        Вход
                    </Button>
                </>
            )}
            {isAuthenticated && (
                <>
                    <Button onClick={() => navigate('/profile')} size="small" color="primary" >
                        Профиль
                    </Button>
                    <Button onClick={() => navigate('/signout')} size="small" color="primary" >
                        Выход
                    </Button>
                </>
            )}
        </>
    );
};

export default SignMenu;
