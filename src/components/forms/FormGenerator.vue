<script setup lang="ts">
import { toRefs } from 'vue';
import type { FieldSchema, FormDataModel } from '@/types/form';
import BaseInput from '@/components/ui/BaseInput.vue';
import BaseSelect from '@/components/ui/BaseSelect.vue';
import BaseCheckbox from '@/components/ui/BaseCheckbox.vue';
import BaseTextarea from '@/components/ui/BaseTextarea.vue';

const props = defineProps<{
  schema: FieldSchema[];
  modelValue: FormDataModel;
  loading?: boolean;
  title?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: FormDataModel): void;
  (e: 'submit', value: FormDataModel): void;
  (e: 'cancel'): void;
}>();

const { modelValue } = toRefs(props);

const updateField = (key: string, value: any) => {
  emit('update:modelValue', { ...modelValue.value, [key]: value });
};

const componentMap: Record<string, any> = {
  input: BaseInput,
  select: BaseSelect,
  checkbox: BaseCheckbox,
  textarea: BaseTextarea,
};
</script>

<template>
  <form class="form-card" @submit.prevent="emit('submit', modelValue)">
    <div v-if="title" class="form-card__header">
      <h3>{{ title }}</h3>
    </div>
    
    <div class="form-card__body">
      <div v-for="field in schema" :key="field.name" class="form-card__field">
        <slot 
          :name="field.name" 
          :field="field" 
          :model="modelValue" 
          :update="updateField"
        >
          <component
            :is="componentMap[field.type]"
            :id="field.name"
            :label="field.label"
            :model-value="modelValue[field.name]"
            :options="field.options || []"
            v-bind="field.attrs"
            @update:modelValue="(val: any) => updateField(field.name, val)"
          />
        </slot>
      </div>
    </div>

    <div class="form-card__footer">
      <button type="button" class="btn btn--danger" @click="emit('cancel')">Cancel</button>
      <button type="submit" class="btn btn--primary" :disabled="loading">
        {{ loading ? 'Processing...' : 'Save Data' }}
      </button>
    </div>
  </form>
</template>

<style scoped lang="scss">
.form-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  border: 1px solid var(--border);

  &__header {
    background: #f8fafc;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--border);
    h3 { margin: 0; font-size: 1.1rem; color: var(--text-main); }
  }

  &__body {
    padding: 1.5rem;
  }

  &__footer {
    padding: 1rem 1.5rem;
    background: #f8fafc;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
  }
}
</style>
