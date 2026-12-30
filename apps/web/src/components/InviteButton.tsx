import { Invitation } from "@/types/invitation";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { getCsrfToken } from "@/lib/csrf";

type InviteButtonProps = {
  boardId: string;
};

export default function InviteButton({ boardId }: InviteButtonProps) {
  const [link, setLink] = useState("");

  async function handleCreate() {
    try {
      const res = await fetch(`/api/boards/${boardId}/invitations`, {
        method: "POST",
        headers: { "X-XSRF-TOKEN": getCsrfToken() },
      });
      if (res.status === 403) {
        alert("보드의 주인만 초대할 수 있습니다.");
        return;
      }
      if (!res.ok) {
        alert(`초대 링크를 만들지 못했습니다. (${res.status})`);
        return;
      }
      const invitation: Invitation = await res.json();
      setLink(`${window.location.origin}/invite/${invitation.token}`);
    } catch (error) {
      console.error(error);
      alert("서버에 연결할 수 없습니다. 네트워크를 확인해 주세요.");
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(link);
      alert("링크를 복사했습니다.");
    } catch (error) {
      console.error(error);
      alert("복사하지 못했습니다. 링크를 직접 선택해서 복사해 주세요.");
    }
  }

  if (link === "") {
    return (
      <Button variant="outline" className="mt-4" onClick={handleCreate}>
        초대 링크 만들기
      </Button>
    );
  }

  return (
    <div className="mt-4 flex max-w-md gap-2">
      <Input value={link} readOnly />
      <Button variant="outline" onClick={handleCopy}>
        복사
      </Button>
    </div>
  );
}
