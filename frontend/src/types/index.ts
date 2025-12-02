export interface Task {
  id: number;
  title: string;
  status: 'pending' | 'completed';
  created_at?: string;
  updated_at?: string;
}
