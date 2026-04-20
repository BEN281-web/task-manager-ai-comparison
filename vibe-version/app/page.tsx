import { TaskManager } from '@/components/TaskManager';

export const metadata = {
  title: 'Task Manager',
  description: 'A simple, clean task manager to organize your work',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-8 px-4">
      <TaskManager />
    </main>
  );
}
