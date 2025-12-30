<script setup lang="ts">
</script>

<template>
  <div class="app-layout">
    <aside class="sidebar">
      <div class="brand">OMNI-FORM</div>
      <nav>
        <router-link to="/">1. Login</router-link>
        <router-link to="/profile">2. Profile</router-link>
        <router-link to="/product">3. Product</router-link>
        <router-link to="/survey">4. Survey (Slots)</router-link>
        <div class="divider"></div>
        <router-link to="/history">View History</router-link>
      </nav>
    </aside>
    <main class="content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<style lang="scss">
@use '@/assets/styles/main.scss';

.app-layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background: white;
  border-right: 1px solid var(--border);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;

  .brand {
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--primary);
    margin-bottom: 2rem;
  }

  nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    a {
      text-decoration: none;
      color: var(--text-muted);
      padding: 0.5rem 0.75rem;
      border-radius: 6px;
      transition: all 0.2s;

      &:hover {
        background: #f1f5f9;
        color: var(--text-main);
      }

      &.router-link-active {
        background: #e0e7ff;
        color: var(--primary);
        font-weight: 600;
      }
    }

    .divider {
      height: 1px;
      background: var(--border);
      margin: 1rem 0;
    }
  }
}

.content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
