"use client";

import { useEffect, useState } from "react";
import TaskColumn from "@/components/TaskColumn";
import TaskCreateForm from "@/components/TaskCreateForm";
import { type Task, STATUSES } from "@/types/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    async function loadTask() {
      try {
        const res = await fetch("/api/tasks");
        if (!res.ok) {
          alert(`카드 목록을 불러오지 못했습니다. (${res.status})`);
          return;
        }
        const data: Task[] = await res.json();
        setTasks(data);
      } catch (error) {
        console.error(error);
        alert("서버에 연결할 수 없습니다. 네트워크를 확인해 주세요.");
      }
    }
    loadTask();
  }, []);

  function handleCreate(task: Task) {
    setTasks((prev) => [...prev, task]);
  }

  function handleMoved(moved: Task) {
    setTasks((prev) =>
      prev.map((task) => (task.id === moved.id ? moved : task)),
    );
  }

  function handleDeleted(id: number) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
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
            onDeleted={handleDeleted}
          />
        ))}
      </div>
    </main>
  );
}
