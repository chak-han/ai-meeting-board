"use client";

import TaskColumn from "@/components/TaskColumn";
import TaskCreateForm from "@/components/TaskCreateForm";
import { type Task, STATUSES } from "@/types/task";
import { useQuery, useQueryClient } from "@tanstack/react-query";

async function fetchTasks(): Promise<Task[]> {
  const res = await fetch("/api/boards/1/tasks");
  if (!res.ok) {
    throw new Error(`카드 목록을 불러오지 못했습니다. (${res.status})`);
  }
  return res.json();
}

export default function Home() {
  const queryClient = useQueryClient();
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasks,
  });

  function handleCreated(task: Task) {
    queryClient.setQueryData<Task[]>(["tasks"], (prev = []) => [...prev, task]);
  }

  function handleDeleted(id: number) {
    queryClient.setQueryData<Task[]>(["tasks"], (prev = []) =>
      prev.filter((task) => task.id !== id),
    );
  }

  function handleUpdated(updated: Task) {
    queryClient.setQueryData<Task[]>(["tasks"], (prev = []) =>
      prev.map((task) => (task.id === updated.id ? updated : task)),
    );
  }

  if (isPending) {
    return <main className="p-8 text-muted-foreground">불러오는 중...</main>;
  }
  if (isError) {
    return <main className="p-8 text-destructive">{error.message}</main>;
  }

  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-2xl font-bold tracking-tight">칸반 보드</h1>
      <TaskCreateForm onCreated={handleCreated} />
      <div className="mt-6 grid items-start gap-4 md:grid-cols-3">
        {STATUSES.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={data.filter((task) => task.status === status)}
            onMoved={handleUpdated}
            onDeleted={handleDeleted}
            onEdited={handleUpdated}
          />
        ))}
      </div>
    </main>
  );
}
