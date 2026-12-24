import { type Me } from "@/types/me";

export async function fetchMe(): Promise<Me | null> {
  const res = await fetch("/api/me");
  if (res.status === 401) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`내 정보를 불러오지 못했습니다. (${res.status})`);
  }
  return res.json();
}
