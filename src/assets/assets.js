import gs_logo from "./gs_logo.jpg"
import happy_store from "./happy_store.webp"
import upload_area from "./upload_area.svg"
// Tribal Art Placeholders
import hero_model_img from "./elegant_hero.svg"
import tribal_pattachitra from "./tribal_pattachitra.svg"
import tribal_dhokra from "./tribal_dhokra.svg"
import tribal_saura from "./tribal_saura.svg"

// AngledSlider Images
import AngledSlider1 from "./AngledSlider1.png"
import AngledSlider2 from "./AngledSlider2.png"
import AngledSlider3 from "./AngledSlider3.png"
import AngledSlider4 from "./AngledSlider4.png"
import AngledSlider5 from "./AngledSlider5.png"
import AngledSlider6 from "./AngledSlider6.png"

// Tribal Art Decorative Images
import test1 from "./test1.png"
import test2 from "./test2.png"
import test3 from "./test3.png"
import test4 from "./test4.png"
import test5 from "./test5.png"


import product_img1 from "./product_img1.png"
import product_img2 from "./product_img2.png"
import product_img3 from "./product_img3.png"
import product_img4 from "./product_img4.png"
import product_img5 from "./product_img5.png"
import product_img6 from "./product_img6.png"
import product_img7 from "./product_img7.png"
import product_img8 from "./product_img8.png"
import product_img9 from "./product_img9.png"
import product_img10 from "./product_img10.png"
import product_img11 from "./product_img11.png"
import product_img12 from "./product_img12.png"
import { ClockFadingIcon, HeadsetIcon, SendIcon } from "lucide-react";
import profile_pic1 from "./profile_pic1.jpg"
import profile_pic2 from "./profile_pic2.jpg"
import profile_pic3 from "./profile_pic3.jpg"

export const assets = {
    upload_area, hero_model_img,
    hero_product_img1: undefined, hero_product_img2: undefined, gs_logo,
}

export const angledSliderImages = [
    AngledSlider1,
    AngledSlider2,
    AngledSlider3,
    AngledSlider4,
    AngledSlider5,
    AngledSlider6
]

import brush1 from "./brush1.png"
import brush2 from "./brush2.png"
import brush3 from "./brush3.png"
import brush4 from "./brush4.png"
import brush5 from "./brush5.png"

export const brushImages = [
    brush1,
    brush2,
    brush3,
    brush4,
    brush5
]

export const tribalArtImages = [
    test1,
    test2,
    test3,
    test4,
    test5
]

export const tribalArtIcons = {
    "Pattachitra": tribal_pattachitra,
    "Dhokra": tribal_dhokra,
    "Saura": tribal_saura,
    // Fallback or mapped icons for others if specific svgs aren't available yet
    "Terracotta": tribal_dhokra, // Placeholder
    "Applique": tribal_pattachitra, // Placeholder
    "Palm Leaf": tribal_saura // Placeholder
};

export const categories = ["Pattachitra", "Dhokra", "Saura", "Terracotta", "Applique", "Palm Leaf"];

export const dummyRatingsData = [
    { id: "rat_1", rating: 5.0, review: "Absolutely stunning Pattachitra painting. The details are mesmerizing.", user: { name: 'Anjali Das', image: profile_pic1 }, productId: "prod_1", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530', product: { name: 'Pattachitra Krishna', category: 'Pattachitra', id: 'prod_1' } },
    { id: "rat_2", rating: 5.0, review: "Beautiful Dhokra craft. A perfect centerpiece for my living room.", user: { name: 'Rahul Sharma', image: profile_pic2 }, productId: "prod_2", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530', product: { name: 'Dhokra Musician', category: 'Dhokra', id: 'prod_2' } },
]

export const dummyStoreData = {
    id: "store_1",
    userId: "user_1",
    name: "Odisha Tribal Gallery",
    description: "Authentic handcrafted tribal art from the heart of Odisha.",
    username: "odisha_gallery",
    address: "Bhubaneswar, Odisha, India",
    status: "approved",
    isActive: true,
    logo: gs_logo,
    email: "contact@odishagallery.com",
    contact: "+91 1234567890",
    createdAt: "2025-09-04T09:04:16.189Z",
    updatedAt: "2025-09-04T09:04:44.273Z",
    user: {
        id: "user_1",
        name: "Admin",
        email: "admin@odishagallery.com",
        image: gs_logo,
    }
}

export const productDummyData = [
    {
        id: "prod_1",
        name: "Premium Pattachitra Handbag",
        description: "Elegant handbag featuring intricate Pattachitra art. Crafted with fine leather and traditional motifs.",
        mrp: 29999,
        price: 24999,
        images: [AngledSlider1],
        category: "Pattachitra",
        storeId: "store_1",
        inStock: true,
        store: dummyStoreData,
        rating: dummyRatingsData,
        dimensions: "12 x 10 x 4 inches",
        materials: "Leather, Canvas",
        createdAt: 'Sat Jul 29 2025 14:51:25 GMT+0530',
        updatedAt: 'Sat Jul 29 2025 14:51:25 GMT+0530',
    },
    {
        id: "prod_2",
        name: "Dhokra Art Watch",
        description: "A unique timepiece incorporating Dhokra metal casting techniques. A blend of tradition and modernity.",
        mrp: 54999,
        price: 44999,
        images: [AngledSlider2],
        storeId: "store_1",
        inStock: true,
        store: dummyStoreData,
        category: "Dhokra",
        rating: dummyRatingsData,
        dimensions: "42mm case",
        materials: "Brass, Stainless Steel",
        createdAt: 'Sat Jul 28 2025 14:51:25 GMT+0530',
        updatedAt: 'Sat Jul 28 2025 14:51:25 GMT+0530',
    },
    {
        id: "prod_3",
        name: "Saura Wall Decor",
        description: "Traditional Saura painting on canvas, depicting tribal life and nature. Perfect for adding cultural depth.",
        mrp: 19999,
        price: 14999,
        images: [AngledSlider3],
        storeId: "store_1",
        inStock: true,
        store: dummyStoreData,
        category: "Saura",
        rating: dummyRatingsData,
        dimensions: "24 x 36 inches",
        materials: "Canvas, Natural Colors",
        createdAt: 'Sat Jul 27 2025 14:51:25 GMT+0530',
        updatedAt: 'Sat Jul 27 2025 14:51:25 GMT+0530',
    },
    {
        id: "prod_4",
        name: "Terracotta Vase",
        description: "Handcrafted Terracotta vase with intricate carvings. Adds an earthy, rustic charm to your home.",
        mrp: 2499,
        price: 1899,
        images: [AngledSlider4],
        storeId: "store_1",
        inStock: true,
        store: dummyStoreData,
        category: "Terracotta",
        rating: dummyRatingsData,
        dimensions: "12 inches height",
        materials: "Clay",
        createdAt: 'Sat Jul 27 2025 14:51:25 GMT+0530',
        updatedAt: 'Sat Jul 27 2025 14:51:25 GMT+0530',
    },
    {
        id: "prod_5",
        name: "Applique Work Lamp Shade",
        description: "Colorful Applique work lamp shade from Pipli. Creates a warm and vibrant ambiance.",
        mrp: 4499,
        price: 3299,
        images: [AngledSlider5],
        storeId: "store_1",
        inStock: true,
        store: dummyStoreData,
        category: "Applique",
        rating: dummyRatingsData,
        dimensions: "10 x 10 inches",
        materials: "Fabric",
        createdAt: 'Sat Jul 27 2025 14:51:25 GMT+0530',
        updatedAt: 'Sat Jul 27 2025 14:51:25 GMT+0530',
    },
    {
        id: "prod_6",
        name: "Palm Leaf Etching",
        description: "Exquisite Pattachitra on Palm Leaf (Talapatra Chitra). Detailed storytelling through etching.",
        mrp: 15999,
        price: 11999,
        images: [AngledSlider6],
        storeId: "store_1",
        inStock: true,
        store: dummyStoreData,
        category: "Palm Leaf",
        rating: dummyRatingsData,
        dimensions: "15 x 5 inches",
        materials: "Palm Leaf",
        createdAt: 'Sat Jul 27 2025 14:51:25 GMT+0530',
        updatedAt: 'Sat Jul 27 2025 14:51:25 GMT+0530',
    },
    {
        id: "prod_13",
        name: "Dhokra Figurine",
        description: "Small Dhokra metal figurine. A perfect collectible item.",
        mrp: 5999,
        price: 2499,
        images: [product_img4],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Dhokra",
        rating: dummyRatingsData,
        createdAt: 'Sat Jul 26 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 26 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_14",
        name: "Saura Painting Scroll",
        description: "Long scroll painting featuring Saura tribal art patterns.",
        mrp: 3999,
        price: 2499,
        images: [product_img5],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Saura",
        rating: [...dummyRatingsData, ...dummyRatingsData],
        createdAt: 'Sat Jul 25 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 25 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_15",
        name: "Terracotta Horse",
        description: "Traditional Terracotta horse, often used in rituals and decor.",
        mrp: 4999,
        price: 2499,
        images: [product_img6],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Terracotta",
        rating: [...dummyRatingsData, ...dummyRatingsData],
        createdAt: 'Sat Jul 25 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 25 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_7",
        name: "Palm Leaf Bookmark",
        description: "Intricately etched Palm Leaf bookmark.",
        mrp: 699,
        price: 249,
        images: [product_img7],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Palm Leaf",
        rating: [...dummyRatingsData, ...dummyRatingsData],
        createdAt: 'Sat Jul 24 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 24 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_8",
        name: "Applique Wall Hanging",
        description: "Circular Applique wall hanging with mirror work.",
        mrp: 7999,
        price: 2499,
        images: [product_img8],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Applique",
        rating: [...dummyRatingsData, ...dummyRatingsData],
        createdAt: 'Sat Jul 23 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 23 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_9",
        name: "Pattachitra Tray",
        description: "Serving tray adorned with Pattachitra art.",
        mrp: 6999,
        price: 2499,
        images: [product_img9],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Pattachitra",
        rating: [...dummyRatingsData, ...dummyRatingsData],
        createdAt: 'Sat Jul 22 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 22 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_10",
        name: "Dhokra Necklace",
        description: "Statement necklace made with Dhokra art.",
        mrp: 14999,
        price: 2499,
        images: [product_img10],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Dhokra",
        rating: [...dummyRatingsData, ...dummyRatingsData],
        createdAt: 'Sat Jul 21 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 21 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_11",
        name: "Saura Box",
        description: "Wooden storage box with Saura art painting.",
        mrp: 2999,
        price: 2499,
        images: [product_img11],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Saura",
        rating: [...dummyRatingsData, ...dummyRatingsData],
        createdAt: 'Sat Jul 20 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 20 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_12",
        name: "Terracotta Pot",
        description: "Simple yet elegant terracotta pot for plants.",
        mrp: 1599,
        price: 499,
        images: [product_img12],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Terracotta",
        rating: [...dummyRatingsData, ...dummyRatingsData],
        createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)',
    }
];

export const ourSpecsData = [
    { title: "Free Shipping", description: "Enjoy fast, free delivery on every order no conditions, just reliable doorstep.", icon: SendIcon, accent: '#05DF72' },
    { title: "7 Days easy Return", description: "Change your mind? No worries. Return any item within 7 days.", icon: ClockFadingIcon, accent: '#FF8904' },
    { title: "24/7 Customer Support", description: "We're here for you. Get expert help with our customer support.", icon: HeadsetIcon, accent: '#A684FF' }
]

export const addressDummyData = {
    id: "addr_1",
    userId: "user_1",
    name: "John Doe",
    email: "johndoe@example.com",
    street: "123 Main St",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "USA",
    phone: "1234567890",
    createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)',
}

export const couponDummyData = [
    { code: "NEW20", description: "20% Off for New Users", discount: 20, forNewUser: true, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:35:31.183Z" },
    { code: "NEW10", description: "10% Off for New Users", discount: 10, forNewUser: true, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:35:50.653Z" },
    { code: "OFF20", description: "20% Off for All Users", discount: 20, forNewUser: false, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:42:00.811Z" },
    { code: "OFF10", description: "10% Off for All Users", discount: 10, forNewUser: false, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:42:21.279Z" },
    { code: "PLUS10", description: "20% Off for Members", discount: 10, forNewUser: false, forMember: true, isPublic: false, expiresAt: "2027-03-06T00:00:00.000Z", createdAt: "2025-08-22T11:38:20.194Z" }
]

export const dummyUserData = {
    id: "user_31dQbH27HVtovbs13X2cmqefddM",
    name: "GreatStack",
    email: "greatstack@example.com",
    image: gs_logo,
    cart: {}
}

export const orderDummyData = [
    {
        id: "cmemm75h5001jtat89016h1p3",
        total: 214.2,
        status: "DELIVERED",
        userId: "user_31dQbH27HVtovbs13X2cmqefddM",
        storeId: "cmemkqnzm000htat8u7n8cpte",
        addressId: "cmemm6g95001ftat8omv9b883",
        isPaid: false,
        paymentMethod: "COD",
        createdAt: "2025-08-22T09:15:03.929Z",
        updatedAt: "2025-08-22T09:15:50.723Z",
        isCouponUsed: true,
        coupon: dummyRatingsData[2],
        orderItems: [
            { orderId: "cmemm75h5001jtat89016h1p3", productId: "cmemlydnx0017tat8h3rg92hz", quantity: 1, price: 89, product: productDummyData[0], },
            { orderId: "cmemm75h5001jtat89016h1p3", productId: "cmemlxgnk0015tat84qm8si5v", quantity: 1, price: 149, product: productDummyData[1], }
        ],
        address: addressDummyData,
        user: dummyUserData
    },
    {
        id: "cmemm6jv7001htat8vmm3gxaf",
        total: 421.6,
        status: "DELIVERED",
        userId: "user_31dQbH27HVtovbs13X2cmqefddM",
        storeId: "cmemkqnzm000htat8u7n8cpte",
        addressId: "cmemm6g95001ftat8omv9b883",
        isPaid: false,
        paymentMethod: "COD",
        createdAt: "2025-08-22T09:14:35.923Z",
        updatedAt: "2025-08-22T09:15:52.535Z",
        isCouponUsed: true,
        coupon: couponDummyData[0],
        orderItems: [
            { orderId: "cmemm6jv7001htat8vmm3gxaf", productId: "cmemm1f3y001dtat8liccisar", quantity: 1, price: 229, product: productDummyData[2], },
            { orderId: "cmemm6jv7001htat8vmm3gxaf", productId: "cmemm0nh2001btat8glfvhry1", quantity: 1, price: 99, product: productDummyData[3], },
            { orderId: "cmemm6jv7001htat8vmm3gxaf", productId: "cmemlz8640019tat8kz7emqca", quantity: 1, price: 199, product: productDummyData[4], }
        ],
        address: addressDummyData,
        user: dummyUserData
    }
]

export const storesDummyData = [
    {
        id: "cmemkb98v0001tat8r1hiyxhn",
        userId: "user_31dOriXqC4TATvc0brIhlYbwwc5",
        name: "GreatStack",
        description: "GreatStack is the education marketplace where you can buy goodies related to coding and tech",
        username: "greatstack",
        address: "123 Maplewood Drive Springfield, IL 62704 USA",
        status: "approved",
        isActive: true,
        logo: gs_logo,
        email: "greatstack@example.com",
        contact: "+0 1234567890",
        createdAt: "2025-08-22T08:22:16.189Z",
        updatedAt: "2025-08-22T08:22:44.273Z",
        user: dummyUserData,
    },
    {
        id: "cmemkqnzm000htat8u7n8cpte",
        userId: "user_31dQbH27HVtovbs13X2cmqefddM",
        name: "Happy Shop",
        description: "At Happy Shop, we believe shopping should be simple, smart, and satisfying. Whether you're hunting for the latest fashion trends, top-notch electronics, home essentials, or unique lifestyle products — we've got it all under one digital roof.",
        username: "happyshop",
        address: "3rd Floor, Happy Shop , New Building, 123 street , c sector , NY, US",
        status: "approved",
        isActive: true,
        logo: happy_store,
        email: "happyshop@example.com",
        contact: "+0 123456789",
        createdAt: "2025-08-22T08:34:15.155Z",
        updatedAt: "2025-08-22T08:34:47.162Z",
        user: dummyUserData,
    }
]

export const dummyAdminDashboardData = {
    "orders": 6,
    "stores": 2,
    "products": 12,
    "revenue": "959.10",
    "allOrders": [
        { "createdAt": "2025-08-20T08:46:58.239Z", "total": 145.6 },
        { "createdAt": "2025-08-22T08:46:21.818Z", "total": 97.2 },
        { "createdAt": "2025-08-22T08:45:59.587Z", "total": 54.4 },
        { "createdAt": "2025-08-23T09:15:03.929Z", "total": 214.2 },
        { "createdAt": "2025-08-23T09:14:35.923Z", "total": 421.6 },
        { "createdAt": "2025-08-23T11:44:29.713Z", "total": 26.1 },
        { "createdAt": "2025-08-24T09:15:03.929Z", "total": 214.2 },
        { "createdAt": "2025-08-24T09:14:35.923Z", "total": 421.6 },
        { "createdAt": "2025-08-24T11:44:29.713Z", "total": 26.1 },
        { "createdAt": "2025-08-24T11:56:29.713Z", "total": 36.1 },
        { "createdAt": "2025-08-25T11:44:29.713Z", "total": 26.1 },
        { "createdAt": "2025-08-25T09:15:03.929Z", "total": 214.2 },
        { "createdAt": "2025-08-25T09:14:35.923Z", "total": 421.6 },
        { "createdAt": "2025-08-25T11:44:29.713Z", "total": 26.1 },
        { "createdAt": "2025-08-25T11:56:29.713Z", "total": 36.1 },
        { "createdAt": "2025-08-25T11:30:29.713Z", "total": 110.1 }
    ]
}

export const dummyStoreDashboardData = {
    "ratings": dummyRatingsData,
    "totalOrders": 2,
    "totalEarnings": 636,
    "totalProducts": 5
}