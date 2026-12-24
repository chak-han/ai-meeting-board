"use client";

import { fetchMe } from "@/lib/me";
import { useQuery } from "@tanstack/react-query";
import { buttonVariants } from "./ui/button";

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
