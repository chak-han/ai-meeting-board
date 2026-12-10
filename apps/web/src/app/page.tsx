"use client";

import { useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  status: string;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then((response) => response.json())
      .then((data: Task[]) => setTasks(data));
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">카드 목록</h1>
      <ul className="mt-4 space-y-2">
        {tasks.map((task) => (
          <li key={task.id}>
            {task.id} {task.title} {task.status}
          </li>
        ))}
      </ul>
    </main>
  );
}
