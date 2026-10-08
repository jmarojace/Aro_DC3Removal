import {createRouter, createWebHistory } from "vue-router";
import Welcome from "../views/Welcome.vue";
import Product from "../views/Product.vue";
import Orders from "../views/Orders.vue";
import Basket from "../views/Basket.vue";

const routes = [
    {
        path: '/welcome',
        name: 'Welcome',
        component: Welcome
    },
    {
        path: '/product',
        name: 'Product',
        component: Product
    },
    {
        path: '/orders',
        name: 'Orders',
        component: Orders
    },
    {
        path: '/basket',
        name: 'Basket',
        component: Basket
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router