import { Store } from 'vuex'
import { FormDataModel } from './form'

export interface RootState {
  forms: {
    savedForms: Array<{
      id: string;
      timestamp: number;
      data: FormDataModel;
      source: string;
    }>
  }
}

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $store: Store<RootState>
  }
}
