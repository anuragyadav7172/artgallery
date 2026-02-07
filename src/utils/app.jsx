/**
 * Centralized Route Definitions
 * Use these constants instead of hardcoding strings in components/pages
 */

export const ROUTES = {
    HOME: '/',
    SHOP: {
        ROOT: '/shop',
        DETAIL: (username) => `/shop/${username}`, // If using username
        PRODUCT: (id) => `/product/${id}`
    },
    CART: '/cart',
    ORDERS: {
        ROOT: '/orders',
        CUSTOM: '/custom-orders',
        TRACK: '/track-order', // Future feature
    },
    ABOUT: '/about',
    CREATE_STORE: '/create-store',
    CHECKOUT: '/checkout',
    LOADING: '/loading',
    AUTH: {
        LOGIN: '/login',
        REGISTER: '/register',
        FORGOT_PASSWORD: '/forgot-password'
    }
};

export const MENU_LINKS = [
    { text: "Home", path: ROUTES.HOME },
    { text: "Gallery", path: ROUTES.SHOP.ROOT },
    { text: "Custom Orders", path: ROUTES.ORDERS.CUSTOM },
    { text: "About", path: ROUTES.ABOUT }
];
