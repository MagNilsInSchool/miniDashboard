export interface Task extends TaskToSubmit {
    date: Date;
    status: 'pending' | 'completed';
}

export interface TaskToSubmit {
    name: string;
    category?: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
}
