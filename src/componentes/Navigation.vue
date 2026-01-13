<script setup lang="ts">
    import { RouterLink, useRoute } from 'vue-router'
    const isActiveLink = (path: String)=>{
        const route =useRoute()
        return route.path ===path
    }
</script>

<template>
   <nav class="h-screen w-2xs bg-[#41B883]">
    <ul class="font-poppins letter-spacing-wide space-y-10 text-white text-xl font-semibold">
        <li :class="[isActiveLink('/') ?'bg-[#238e5e]': 'hover:bg-[#238e5e]', 'h-16','h-16', 'px-2', 'box-border','flex', 'items-center', 'justify-center', 'gap-2']" >

                <i class="pi pi-bookmark text-white"></i>
                <RouterLink class="flex h-full w-full items-center" to="/">Dashboard
                </RouterLink>

           
        </li>
        <li :class="[isActiveLink('/books') ?'bg-[#238e5e]':'hover:bg-[#238e5e]','h-16','px-2', 'box-border','flex', 'items-center', 'justify-center', 'gap-2']" >
            <i class="pi pi-bookmark text-white"></i>
            <RouterLink class="flex h-full w-full items-center" to="/books">Todos Livros</RouterLink>
        </li>
        <li :class="[isActiveLink('/reading') ?'bg-[#238e5e]': 'hover:bg-[#238e5e]','h-16', 'px-2', 'box-border','flex', 'items-center', 'justify-center', 'gap-2']" >
            <i class="pi pi-bookmark text-white"></i>
            <RouterLink class="flex h-full w-full items-center" to="/reading">Lendo atualmente</RouterLink>
        </li>
        <li :class="[isActiveLink('/read') ?'bg-[#238e5e]': 'hover:bg-[#238e5e]','h-16', 'px-2', 'box-border','flex', 'items-center', 'justify-center', 'gap-2']" >
            <i class="pi pi-bookmark text-white"></i>
            <RouterLink class="flex h-full w-full items-center" to="/read">Livros lidos</RouterLink>
        </li>
        <li :class="[isActiveLink('/wishlist') ?'bg-[#238e5e]': 'hover:bg-[#238e5e]','h-16', 'px-2', 'box-border','flex', 'items-center', 'justify-center', 'gap-2']" >
            <i class="pi pi-bookmark text-white"></i>
            <RouterLink class="flex h-full w-full items-center" to="/wishlist">Lista de desejos</RouterLink>
        </li>
        <button @click="()=>console.log('Adicionar Livros')" class="cursor-pointer h-16 px-2 box-border flex items-center justify-center gap-2">
            <i class="pi pi-plus-circle text-white"></i>
            <span>Adicionar Livros</span>
        </button>
        
    </ul>
   </nav>
</template>