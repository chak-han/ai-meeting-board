"use client";

import TaskColumn from "@/components/TaskColumn";
import TaskCreateForm from "@/components/TaskCreateForm";
import { type Task, STATUSES } from "@/types/task";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { fetchMe } from "@/lib/me";
import InviteButton from "@/components/InviteButton";
import Link from "next/link";

async function fetchTasks(boardId: string): Promise<Task[] | null> {
  const res = await fetch(`/api/boards/${boardId}/tasks`);
  if (res.status === 403) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`카드 목록을 불러오지 못했습니다. (${res.status})`);
  }
  return res.json();
}

export default function BoardPage() {
  const { boardId } = useParams<{ boardId: string }>();
  const queryClient = useQueryClient();
  const meQuery = useQuery({ queryKey: ["me"], queryFn: fetchMe });
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["tasks", boardId],
    queryFn: () => fetchTasks(boardId),
    enabled: !!meQuery.data,
  });

  function handleCreated(task: Task) {
    queryClient.setQueryData<Task[]>(["tasks", boardId], (prev = []) => [
      ...prev,
      task,
    ]);
  }

  function handleDeleted(id: number) {
    queryClient.setQueryData<Task[]>(["tasks", boardId], (prev = []) =>
      prev.filter((task) => task.id !== id),
    );
  }

  function handleUpdated(updated: Task) {
    queryClient.setQueryData<Task[]>(["tasks", boardId], (prev = []) =>
      prev.map((task) => (task.id === updated.id ? updated : task)),
    );
  }

  if (meQuery.isError) {
    return (
      <main className="p-8 text-destructive">{meQuery.error.message}</main>
    );
  }
  if (meQuery.data === null) {
    return (
      <main className="mx-auto max-w-6xl p-8">
        <h1 className="text-2xl font-bold tracking-tight">칸반 보드</h1>
        <p className="mt-2 text-muted-foreground">
          로그인하면 이 보드를 볼 수 있어요.
        </p>
      </main>
    );
  }

  if (isPending) {
    return <main className="p-8 text-muted-foreground">불러오는 중...</main>;
  }
  if (isError) {
    return <main className="p-8 text-destructive">{error.message}</main>;
  }

  if (data === null) {
    return (
      <main className="mx-auto max-w-6xl p-8">
        <h1 className="text-2xl font-bold tracking-tight">칸반 보드</h1>
        <p className="mt-2 text-muted-foreground">이 보드의 멤버가 아니에요.</p>
        <Link href="/" className="mt-4 inline-block underline">
          내 보드 목록으로
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-2xl font-bold tracking-tight">칸반 보드</h1>
      <InviteButton boardId={boardId} />
      <TaskCreateForm boardId={boardId} onCreated={handleCreated} />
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
