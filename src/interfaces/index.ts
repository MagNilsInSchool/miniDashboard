export interface Task {
    date: Date;
    name: string;
    category?: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    status: 'pending' | 'completed';
}

export interface TaskToSubmit {
    name: string;
    category?: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
}
