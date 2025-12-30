<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  modelValue: boolean;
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
  <div class="form-group form-group__checkbox-row">
    <input type="checkbox" :id="id" v-model="value" class="form-group__control-check" v-bind="$attrs" />
    <label v-if="label" :for="id" class="form-group__label">{{ label }}</label>
  </div>
</template>
