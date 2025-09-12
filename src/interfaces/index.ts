export interface Task extends TaskToSubmit {
    id: number;
    createdAt: Date;
    status: 'pending' | 'completed';
}

export interface TaskToSubmit {
    name: string;
    category?: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
}
