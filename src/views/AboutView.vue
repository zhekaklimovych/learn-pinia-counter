<script setup>
import { useStore } from '@/stores/counter'

const store = useStore();

</script>

<template>
    <div class="about">
        <h1>About</h1>
        <button @click="store.increment">{{ store.count }}</button>
    </div>
</template>