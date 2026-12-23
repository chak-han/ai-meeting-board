"use client";

import { Me } from "@/types/me";
import { useQuery } from "@tanstack/react-query";
import { buttonVariants } from "./ui/button";

async function fetchMe(): Promise<Me | null> {
  const res = await fetch("/api/me");
  if (res.status === 401) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`내 정보를 불러오지 못했습니다. (${res.status})`);
  }
  return res.json();
}

export default function LoginStatus() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
  });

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

  return <span>{data.name}님</span>;
}
