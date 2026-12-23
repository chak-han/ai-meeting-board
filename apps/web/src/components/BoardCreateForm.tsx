import { Board } from "@/types/board";
import { SubmitEvent, useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { getCsrfToken } from "@/lib/csrf";

type BoardCreateFormProps = {
  onCreated: (board: Board) => void;
};

export default function BoardCreateForm({ onCreated }: BoardCreateFormProps) {
  const [name, setName] = useState("");

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (name.trim() === "") {
      return;
    }
    try {
      const res = await fetch("/api/boards", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          "X-XSRF-TOKEN": getCsrfToken(),
        },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) {
        alert(`보드를 만들지 못했습니다. (${res.status})`);
        return;
      }
      const created: Board = await res.json();
      onCreated(created);
      setName("");
    } catch (error) {
      console.error(error);
      alert("서버를 연결할 수 없습니다. 네트워크를 확인해 주세요.");
    }
  }
  return (
    <form onSubmit={handleSubmit} className="mt-6 flex max-w-md gap-2">
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="새 보드 이름"
      />
      <Button>만들기</Button>
    </form>
  );
}
