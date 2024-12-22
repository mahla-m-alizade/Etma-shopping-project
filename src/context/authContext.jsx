import React, { createContext, useContext, useEffect, useState } from 'react';
import { getInfo, getToken } from '../api/endpoint';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [error, setError] = useState(false);
    const [profile, setProfile] = useState({
        name: '',
        region: '',
        address: '',
        address_id: ''
    });

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsLoggedIn(true);
            getProfile();
        }
    }, []);


    const handleToken = async ({ phoneNumber, code }) => {
        try {
            const res = await getToken({ code, mobile: phoneNumber });
            if (res.token) {
                await localStorage.setItem('token', res.token);
                setIsLoggedIn(true);
            }
            if (res.state === 'wrong') {
                setError('رمز وارد شده صحیح نمی باشد.');
            }
        } catch (error) {
            console.error('Error fetching groups:', error);
        }
    };

    const getProfile = async () => {
        try {
            const res = await getInfo();
            setProfile({
                name: res.name,
                address: res.address,
                region: res.region,
                address_id: res.address_id,
            });
        } catch (error) {
            console.error('Error fetching groups:', error);
        }
    }

    const login = async ({ phoneNumber, code }) => {
        await handleToken({ phoneNumber, code });
        await getProfile({ phoneNumber });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, profile, error, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);