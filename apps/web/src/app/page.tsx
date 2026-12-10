"use client";

import { useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  status: string;
};
type TaskColumnProps = {
  status: string;
  tasks: Task[];
};

function TaskColumn({ status, tasks }: TaskColumnProps) {
  return (
    <section className="rounded-lg bg-zinc-100 p-4 text-zinc-900">
      <h2 className="font-semibold">
        {status} ({tasks.length})
      </h2>
      <ul className="mt-3 space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="rounded-md bg-white p-3 shadow-sm">
            {task.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

const STATUSES = ["TODO", "DOING", "DONE"];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then((response) => response.json())
      .then((data: Task[]) => setTasks(data));
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">칸반 보드</h1>
      <div className="mt-6 grid grid-cols-3 gap-4">
        {STATUSES.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={tasks.filter((task) => task.status === status)}
          />
        ))}
      </div>
    </main>
  );
}
