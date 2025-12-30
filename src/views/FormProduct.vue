<script setup lang="ts">
import { ref } from 'vue';
import { useStore } from 'vuex';
import FormGenerator from '@/components/forms/FormGenerator.vue';

const store = useStore();
const data = ref({ sku: '', price: 0, stock: 0, active: true });

const schema = [
  { name: 'sku', type: 'input', label: 'SKU (Product ID)' },
  { name: 'price', type: 'input', label: 'Price ($)', attrs: { type: 'number', step: '0.01' } },
  { name: 'stock', type: 'input', label: 'Stock Qty', attrs: { type: 'number' } },
  { name: 'active', type: 'checkbox', label: 'Product is Active for Sale' },
];

const submit = (val: any) => {
  store.dispatch('forms/saveForm', { data: val, source: 'Product Manager' });
};
</script>

<template>
  <div class="container">
    <h2>3. Product Management</h2>
    <FormGenerator v-model="data" :schema="schema" title="New Product" @submit="submit" />
  </div>
</template>
