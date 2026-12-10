"use client";

import { SubmitEvent, useEffect, useState } from "react";
import TaskColumn from "@/components/TaskColumn";
import type { Task } from "@/types/task";

const STATUSES = ["TODO", "DOING", "DONE"];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((response) => response.json())
      .then((data: Task[]) => setTasks(data));
  }, []);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (title.trim() === "") {
      return;
    }

    fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
      .then((response) => response.json())
      .then((created: Task) => {
        setTasks((prev) => [...prev, created]);
        setTitle("");
      });
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">칸반 보드</h1>
      <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="새 카드 제목"
          className="w-80 rounded-md border border-zinc-800 px-3 py-2"
        />
        <button
          type="submit"
          className="rounded-md bg-zinc-900 px-4 py-2 text-white"
        >
          추가
        </button>
      </form>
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
