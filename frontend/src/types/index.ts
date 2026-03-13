export interface Item {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface ItemCreate {
  title: string;
  description?: string | null;
  completed?: boolean;
}

export interface ItemUpdate {
  title?: string;
  description?: string | null;
  completed?: boolean;
}
