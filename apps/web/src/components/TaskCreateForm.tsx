import { Task } from "@/types/task";
import { SubmitEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCsrfToken } from "@/lib/csrf";

type TaskCreateFormProps = {
  onCreated: (task: Task) => void;
  boardId: string;
};

export default function TaskCreateForm({
  onCreated,
  boardId,
}: TaskCreateFormProps) {
  const [title, setTitle] = useState("");

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (title.trim() === "") {
      return;
    }
    try {
      const res = await fetch(`/api/boards/${boardId}/tasks`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          "X-XSRF-TOKEN": getCsrfToken(),
        },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) {
        alert(`카드를 만들지 못했습니다. (${res.status})`);
        return;
      }
      const created: Task = await res.json();
      onCreated(created);
      setTitle("");
    } catch (error) {
      console.error(error);
      alert("서버에 연결할 수 없습니다. 네트워크를 확인해 주세요.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex max-w-md gap-2">
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="새 카드 추가"
      />
      <Button type="submit">추가</Button>
    </form>
  );
}
