<script setup lang="ts">
import { ref } from 'vue';
import { useStore } from 'vuex';
import FormGenerator from '@/components/forms/FormGenerator.vue';
import type { FieldSchema } from '@/types/form';

const store = useStore();
const loading = ref(false);
const data = ref({ email: '', password: '', remember: false });

const schema: FieldSchema[] = [
  { name: 'email', type: 'input', label: 'Email', attrs: { type: 'email' } },
  { name: 'password', type: 'input', label: 'Password', attrs: { type: 'password' } },
  { name: 'remember', type: 'checkbox', label: 'Remember me' }
];

const submit = async (val: any) => {
  loading.value = true;
  await store.dispatch('forms/saveForm', { data: val, source: 'Login Form' });
  loading.value = false;
  alert('Logged in (mock)');
};
</script>

<template>
  <div class="container">
    <h2>1. Login Form</h2>
    <FormGenerator 
      v-model="data" 
      :schema="schema" 
      title="Secure Login"
      :loading="loading" 
      @submit="submit" 
    />
  </div>
</template>
