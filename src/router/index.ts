import { createRouter, createWebHistory } from "vue-router";

import DashboardView from "@/views/DashboardView.vue";
import BooksView from "@/views/BooksView.vue";
import BookView from "@/views/BookView.vue";
import ReadView from "@/views/ReadView.vue";
import ReadingView from "@/views/ReadingView.vue";
import WishlistView from "@/views/WishlistView.vue";
import NotFoundView from "@/views/NotFoundView.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes:[
        {path: "/", name: "dashboard", component: DashboardView},
        {path:"/books", name:"books", component: BooksView},
        {path:"/books/:id", name:"book", component: BookView},
        {path:"/read", name:"read", component: ReadView},
        {path: "/reading", name:"reading", component: ReadingView},
        {path: "/wishlist", name:"wishlist", component: WishlistView},
        {path: "/:catchAll(.*)*", name:"NotFoundView", component: NotFoundView}
    ]   
})

export default router