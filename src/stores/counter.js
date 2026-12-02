import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useStore = defineStore("counter", () => {
  const count = ref(0);

  const increment = () => count.value++;
  const decrement = () => count.value--;

  const oddOrEven = computed(() => (count.value % 2 === 0 ? "even" : "odd"));

  return {
    //state
    count,

    //actions
    increment,
    decrement,

    //getters
    oddOrEven,
  };
});
