<script setup lang="ts">
import { computed } from 'vue';
import type { FieldOption } from '@/types/form';

const props = defineProps<{
  modelValue: string | number;
  label?: string;
  id: string;
  options: FieldOption[];
}>();

const emit = defineEmits(['update:modelValue']);
const value = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});
</script>

<template>
  <div class="form-group">
    <label v-if="label" :for="id" class="form-group__label">{{ label }}</label>
    <select :id="id" v-model="value" class="form-group__control" v-bind="$attrs">
      <option value="" disabled>Select...</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
    </select>
  </div>
</template>
