"use client";

import { useEffect, useState } from "react";
import TaskColumn from "@/components/TaskColumn";
import TaskCreateForm from "@/components/TaskCreateForm";
import { type Task, STATUSES } from "@/types/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then((response) => response.json())
      .then((data: Task[]) => setTasks(data));
  }, []);

  function handleCreate(task: Task) {
    setTasks((prev) => [...prev, task]);
  }

  function handleMoved(moved: Task) {
    setTasks((prev) =>
      prev.map((task) => (task.id === moved.id ? moved : task)),
    );
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">칸반 보드</h1>
      <TaskCreateForm onCreated={handleCreate} />
      <div className="mt-6 grid grid-cols-3 gap-4">
        {STATUSES.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={tasks.filter((task) => task.status === status)}
            onMoved={handleMoved}
          />
        ))}
      </div>
    </main>
  );
}
