<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const savedForms = computed(() => store.state.forms.savedForms);
</script>

<template>
  <div class="container">
    <h2>5. Submission History (Vuex State)</h2>
    <div v-if="savedForms.length === 0" class="empty-state">
      No data submitted yet. Go fill some forms!
    </div>
    <div v-else class="history-grid">
      <div v-for="item in savedForms" :key="item.id" class="history-card">
        <div class="history-card__meta">
          <span class="badge">{{ item.source }}</span>
          <span class="time">{{ new Date(item.timestamp).toLocaleTimeString() }}</span>
        </div>
        <pre>{{ item.data }}</pre>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.empty-state {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 8px;
  color: #94a3b8;
}

.history-grid {
  display: grid;
  gap: 1rem;
}

.history-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;

  &__meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px dashed #e2e8f0;
  }
}

.badge {
  background: #e0e7ff;
  color: #4338ca;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: bold;
}

.time {
  font-size: 0.8rem;
  color: #94a3b8;
}
</style>
