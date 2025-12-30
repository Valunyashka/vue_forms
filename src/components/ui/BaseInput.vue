<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  modelValue: string | number;
  label?: string;
  id: string;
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
    <input :id="id" v-model="value" class="form-group__control" v-bind="$attrs" />
  </div>
</template>
