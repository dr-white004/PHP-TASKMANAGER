import { Task } from '@/types';
import { CheckCircle, Circle, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskCardProps {
    task: Task;
    onToggle: (id: number, status: 'pending' | 'completed') => void;
    onDelete: (id: number) => void;
}

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
    const isCompleted = task.status === 'completed';

    return (
        <div
            className={cn(
                'group flex items-center justify-between p-4 mb-3 bg-white rounded-xl shadow-sm border border-gray-100 transition-all duration-200 hover:shadow-md',
                isCompleted && 'bg-gray-50'
            )}
        >
            <div className="flex items-center gap-3 overflow-hidden">
                <button
                    onClick={() => onToggle(task.id, isCompleted ? 'pending' : 'completed')}
                    className={cn(
                        'flex-shrink-0 transition-colors duration-200',
                        isCompleted ? 'text-green-500' : 'text-gray-300 hover:text-gray-400'
                    )}
                >
                    {isCompleted ? (
                        <CheckCircle className="w-6 h-6" />
                    ) : (
                        <Circle className="w-6 h-6" />
                    )}
                </button>
                <span
                    className={cn(
                        'text-gray-700 font-medium truncate transition-all duration-200',
                        isCompleted && 'text-gray-400 line-through'
                    )}
                >
                    {task.title}
                </span>
            </div>

            <button
                onClick={() => onDelete(task.id)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100"
                aria-label="Delete task"
            >
                <Trash2 className="w-5 h-5" />
            </button>
        </div>
    );
}
