import { CheckSquare } from 'lucide-react';

export function Header() {
    return (
        <header className="mb-8 text-center">
            <div className="inline-flex items-center justify-center p-3 mb-4 bg-blue-50 rounded-2xl">
                <CheckSquare className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Task Manager</h1>
            <p className="text-gray-500">Stay organized and get things done</p>
        </header>
    );
}
