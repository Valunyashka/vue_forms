import { Module } from 'vuex';
import { RootState } from '@/types/vuex';

export const forms: Module<any, RootState> = {
  namespaced: true,
  state: () => ({
    savedForms: []
  }),
  mutations: {
    SAVE_FORM(state, payload) {
      state.savedForms.unshift({
        id: crypto.randomUUID().slice(0, 8),
        timestamp: Date.now(),
        ...payload
      });
    }
  },
  actions: {
    saveForm({ commit }, payload) {
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          commit('SAVE_FORM', payload);
          resolve();
        }, 500);
      });
    }
  }
};
