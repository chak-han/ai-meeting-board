import { Task } from "@/types/task";
import { SubmitEvent, useState } from "react";

type TaskCreateFormProps = {
  onCreated: (task: Task) => void;
};

export default function TaskCreateForm({ onCreated }: TaskCreateFormProps) {
  const [title, setTitle] = useState("");

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (title.trim() === "") {
      return;
    }
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-type": "application/json" },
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
    <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="새 카드 추가"
        className="w-80 rounded-md border border-zinc-800 px-3 py-2"
      />
      <button
        type="submit"
        className="rounded-md bg-zinc-900 px-4 py-2 text-white"
      >
        추가
      </button>
    </form>
  );
}
