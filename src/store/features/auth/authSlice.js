import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: true,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            const { user, token } = action.payload;
            state.user = user;
            state.token = token;
            state.isAuthenticated = true;
            state.loading = false;
        },
        updateUser: (state, action) => {
            state.user = { ...state.user, ...action.payload };
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.loading = false;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        initializeAuth: (state) => {
            if (typeof window !== 'undefined') {
                const token = localStorage.getItem('microfinancetoken');
                const userData = localStorage.getItem('userData');
                if (token && userData) {
                    try {
                        state.user = JSON.parse(userData);
                        state.token = token;
                        state.isAuthenticated = true;
                    } catch {
                        state.user = null;
                        state.token = null;
                        state.isAuthenticated = false;
                    }
                }
            }
            state.loading = false;
        },
    },
});

export const { setCredentials, updateUser, logout, setLoading, initializeAuth } = authSlice.actions;
export default authSlice.reducer;
