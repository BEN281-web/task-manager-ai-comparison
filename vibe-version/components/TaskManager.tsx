'use client';

import { useState } from 'react';
import { Trash2, Plus, CheckCircle2, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

type FilterType = 'all' | 'active' | 'completed';

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const addTask = () => {
    if (inputValue.trim() === '') return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: inputValue,
      completed: false,
      createdAt: new Date(),
    };

    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeCount = tasks.filter(task => !task.completed).length;
  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Task Manager</h1>
          <p className="text-muted-foreground">Stay organized and get things done</p>
        </div>

        {/* Input Section */}
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="text-base"
          />
          <Button
            onClick={addTask}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            size="icon"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 justify-center flex-wrap">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : ''}
          >
            All
          </Button>
          <Button
            variant={filter === 'active' ? 'default' : 'outline'}
            onClick={() => setFilter('active')}
            className={filter === 'active' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : ''}
          >
            Active ({activeCount})
          </Button>
          <Button
            variant={filter === 'completed' ? 'default' : 'outline'}
            onClick={() => setFilter('completed')}
            className={filter === 'completed' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : ''}
          >
            Completed ({completedCount})
          </Button>
        </div>

        {/* Tasks List */}
        <div className="space-y-2">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {tasks.length === 0 ? 'No tasks yet. Add one to get started!' : 'No tasks in this filter.'}
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {filteredTasks.map(task => (
                <li
                  key={task.id}
                  className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:shadow-sm transition-shadow"
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="flex-shrink-0 text-primary hover:text-primary/80 transition-colors"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>
                  <span
                    className={`flex-1 text-base ${
                      task.completed
                        ? 'text-muted-foreground line-through'
                        : 'text-card-foreground'
                    }`}
                  >
                    {task.title}
                  </span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="flex-shrink-0 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Stats */}
        {tasks.length > 0 && (
          <div className="flex justify-around p-4 bg-secondary rounded-lg border border-border">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-2xl font-bold text-foreground">{tasks.length}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Active</p>
              <p className="text-2xl font-bold text-primary">{activeCount}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold text-accent">{completedCount}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
