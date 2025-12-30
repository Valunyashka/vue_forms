export type FieldType = 'input' | 'select' | 'checkbox' | 'textarea';

export interface FieldOption {
  label: string;
  value: string | number;
}

export interface FieldSchema {
  name: string; 
  type: FieldType;
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: FieldOption[]; 
  attrs?: Record<string, any>; 
}

export type FormDataModel = Record<string, any>;
