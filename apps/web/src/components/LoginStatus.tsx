"use client";

import { fetchMe } from "@/lib/me";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, buttonVariants } from "./ui/button";
import { getCsrfToken } from "@/lib/csrf";

export default function LoginStatus() {
  const queryClient = useQueryClient();
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
  });

  async function handleLogout() {
    try {
      const res = await fetch("/api/logout", {
        method: "POST",
        headers: { "X-XSRF-TOKEN": getCsrfToken() },
      });
      if (!res.ok) {
        alert(`로그아웃하지 못했습니다. (${res.status})`);
        return;
      }
      queryClient.setQueryData(["me"], null);
    } catch (error) {
      console.error(error);
      alert(`서버를 연결할 수 없습니다. 네트워크를 확인해 주세요.`);
    }
  }

  if (isPending) {
    return <span className="text-muted-foreground">확인하는 중...</span>;
  }
  if (isError) {
    return <span className="text-destructive">{error.message}</span>;
  }
  if (data === null) {
    return (
      <a href="/oauth2/authorization/github" className={buttonVariants()}>
        GitHub로 로그인
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span>{data.name}님</span>
      <Button variant="outline" onClick={handleLogout}>
        로그아웃
      </Button>
    </div>
  );
}
