"use client";
import { Button } from "@/components/ui/button";
import { getCsrfToken } from "@/lib/csrf";
import { fetchMe } from "@/lib/me";
import { Board } from "@/types/board";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";

export default function InvitePage() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
  });

  async function handleAccept() {
    try {
      const res = await fetch(`/api/invitations/${token}/accept`, {
        method: "POST",
        headers: { "X-XSRF-TOKEN": getCsrfToken() },
      });
      if (res.status === 404) {
        alert("없는 초대 링크입니다. 다시 확인해 주세요.");
        return;
      }
      if (res.status === 410) {
        alert("만료된 초대장입니다. 새 링크를 받아주세요.");
        return;
      }
      if (!res.ok) {
        alert(`초대를 수락하지 못했습니다. (${res.status})`);
        return;
      }
      const board: Board = await res.json();
      router.push(`/boards/${board.id}`);
    } catch (error) {
      console.error(error);
      alert("서버에 연결할 수 없습니다. 네트워크를 확인해 주세요.");
    }
  }

  if (isPending) {
    return <main className="p-8 text-muted-foreground">불러오는 중...</main>;
  }
  if (isError) {
    return <main className="p-8 text-destructive">{error.message}</main>;
  }

  if (data === null) {
    return (
      <main className="mx-auto max-w-3xl p-8">
        <h1 className="text-2xl font-bold tracking-tight">보드 초대</h1>
        <p className="mt-2 text-muted-foreground">
          로그인하면 초대를 수락할 수 있어요.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold tracking-tight">보드 초대</h1>
      <p className="mt-2 text-muted-foreground">
        수락하면 이 보드의 멤버가 돼요.
      </p>
      <Button className="mt-4" onClick={handleAccept}>
        수락하기
      </Button>
    </main>
  );
}
