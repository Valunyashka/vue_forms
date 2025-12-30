<script setup lang="ts">
import { ref } from 'vue';
import { useStore } from 'vuex';
import FormGenerator from '@/components/forms/FormGenerator.vue';

const store = useStore();
const data = ref({ name: 'Alex', gender: 'u', bio: '' });

const schema = [
  { name: 'name', type: 'input', label: 'Full Name' } as const,
  { 
    name: 'gender', 
    type: 'select', 
    label: 'Gender',
    options: [
      { label: 'Male', value: 'm' },
      { label: 'Female', value: 'f' },
      { label: 'Unspecified', value: 'u' }
    ]
  } as const,
  { name: 'bio', type: 'textarea', label: 'About Me', attrs: { placeholder: 'Short bio...' } } as const
];

const submit = (val: any) => {
  store.dispatch('forms/saveForm', { data: val, source: 'Profile Update' });
  alert('Profile Saved');
};
</script>

<template>
  <div class="container">
    <h2>2. User Profile</h2>
    <FormGenerator v-model="data" :schema="schema" title="Edit Profile" @submit="submit" />
  </div>
</template>
