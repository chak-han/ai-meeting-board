"use client";

import { Board } from "@/types/board";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import BoardCreateForm from "@/components/BoardCreateForm";

async function fetchBoards(): Promise<Board[]> {
  const res = await fetch("/api/boards");
  if (!res.ok) {
    throw new Error(`보드 목록을 불러오지 못했습니다. (${res.status})`);
  }
  return res.json();
}

export default function HomePage() {
  const queryClient = useQueryClient();
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["boards"],
    queryFn: fetchBoards,
  });

  function handleCreated(board: Board) {
    queryClient.setQueryData<Board[]>(["boards"], (prev = []) => [
      ...prev,
      board,
    ]);
  }

  if (isPending) {
    return <main className="p-8 text-muted-foreground">불러오는 중...</main>;
  }
  if (isError) {
    return <main className="p-8 text-destructive">{error.message}</main>;
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold tracking-tight">내 보드</h1>
      <BoardCreateForm onCreated={handleCreated} />
      <ul className="mt-6 space-y-2">
        {data.map((board) => (
          <li key={board.id}>
            <Link
              href={`/boards/${board.id}`}
              className="block rounded-lg border p-4 hover:bg-muted"
            >
              {board.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
