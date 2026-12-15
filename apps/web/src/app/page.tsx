"use client";

import TaskColumn from "@/components/TaskColumn";
import TaskCreateForm from "@/components/TaskCreateForm";
import { type Task, STATUSES } from "@/types/task";
import { useQuery } from "@tanstack/react-query";

async function fetchTasks(): Promise<Task[]> {
  const res = await fetch("/api/tasks");
  if (!res.ok) {
    throw new Error(`카드 목록을 불러오지 못했습니다. (${res.status})`);
  }
  return res.json();
}

export default function Home() {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasks,
  });

  function handleChanged() {
    refetch();
  }

  if (isPending) {
    return <main className="p-8">불러오는 중...</main>;
  }
  if (isError) {
    return <main className="p-8">{error.message}</main>;
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">칸반 보드</h1>
      <TaskCreateForm onCreated={handleChanged} />
      <div className="mt-6 grid grid-cols-3 gap-4">
        {STATUSES.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={data.filter((task) => task.status === status)}
            onMoved={handleChanged}
            onDeleted={handleChanged}
          />
        ))}
      </div>
    </main>
  );
}
