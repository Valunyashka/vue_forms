<script setup lang="ts">
import { ref } from 'vue';
import { useStore } from 'vuex';
import FormGenerator from '@/components/forms/FormGenerator.vue';

const store = useStore();
const data = ref({ satisfaction: 5, feedback: '' });

const schema = [
  { name: 'satisfaction', type: 'input', label: 'Satisfaction (1-10)' },
  { name: 'feedback', type: 'textarea', label: 'Detailed Feedback' }
];

const submit = (val: any) => {
  store.dispatch('forms/saveForm', { data: val, source: 'Customer Survey' });
  alert('Thanks for feedback!');
};
</script>

<template>
  <div class="container">
    <h2>4. Custom Slot Demo (Survey)</h2>
    <FormGenerator v-model="data" :schema="schema" title="Feedback Survey" @submit="submit">
      
      <!-- Customizing the satisfaction field to be a range slider -->
      <template #satisfaction="{ field, model, update }">
        <div class="form-group">
          <label class="form-group__label">{{ field.label }}: <strong>{{ model[field.name] }}</strong></label>
          <input 
            type="range" 
            min="1" 
            max="10" 
            :value="model[field.name]"
            @input="(e) => update(field.name, Number((e.target as HTMLInputElement).value))"
            style="width: 100%; cursor: pointer;"
          />
          <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: gray;">
            <span>Bad</span><span>Excellent</span>
          </div>
        </div>
      </template>

    </FormGenerator>
  </div>
</template>
