<script setup>
import { useStore } from '@/stores/counter'
import Counter from '@/components/Counter.vue';
const store = useStore();

</script>

<template>
    <div class="home">
        <Counter />
        <div class="buttons">
            <button @click="store.decrement">-</button>
            <button @click="store.increment">+</button>
        </div>
        <hr>
        <div>
            The counter is: {{ store.oddOrEven }}
        </div>
        <hr>
        <h3>Edit counter:</h3>
        <input v-model="store.count" type="number">
    </div>
</template>

<style>
.count {
    font-size: 60px;
    margin: 20px;
}

.buttons button {
    font-size: 40px;
    margin: 10px;
}
</style>