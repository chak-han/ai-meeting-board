import { STATUSES, type Task } from "@/types/task";
import { type DragEvent } from "react";

type TaskColumnProps = {
  status: string;
  tasks: Task[];
  onMoved: (task: Task) => void;
  onDeleted: (id: number) => void;
};

export default function TaskColumn({
  status,
  tasks,
  onMoved,
  onDeleted,
}: TaskColumnProps) {
  async function handleMove(id: number, nextStatus: string) {
    try {
      const res = await fetch(`/api/tasks/${id}/status`, {
        method: "PATCH",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) {
        alert(`카드를 옮기지 못했습니다. (${res.status})`);
        return;
      }
      const moved: Task = await res.json();
      onMoved(moved);
    } catch (error) {
      console.error(error);
      alert("서버에 연결할 수 없습니다. 네트워크를 확인해 주세요.");
    }
  }

  async function handleDelete(id: number, title: string) {
    if (!confirm(`"${title}" 카드를 삭제할까요?`)) {
      return;
    }
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
      if (!res.ok) {
        alert(`카드를 삭제하지 못했습니다. (${res.status})`);
        return;
      }
      onDeleted(id);
    } catch (error) {
      console.error(error);
      alert("서버에 연결할 수 없습니다. 네트워크를 확인하세요.");
    }
  }

  function handleDragStart(e: DragEvent<HTMLLIElement>, id: number) {
    e.dataTransfer.setData("text/plain", String(id));
  }

  function handleDragOver(e: DragEvent<HTMLElement>) {
    e.preventDefault();
  }
  function handleDrop(e: DragEvent<HTMLElement>) {
    const id = e.dataTransfer.getData("text/plain");
    handleMove(Number(id), status);
  }

  return (
    <section
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="rounded-md bg-zinc-100 p-4 text-zinc-900"
    >
      <h2 className="font-semibold">
        {status} ({tasks.length})
      </h2>
      <ul className="mt-2 space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            draggable
            onDragStart={(e) => handleDragStart(e, task.id)}
            className="cursor-grab rounded-md bg-white p-3 shadow-sm"
          >
            <p>{task.title}</p>
            <div className="mt-2 flex gap-1">
              {STATUSES.filter((s) => s !== task.status).map((s) => (
                <button
                  key={s}
                  onClick={() => handleMove(task.id, s)}
                  className="rounded bg-zinc-200 px-2 py-1 text-xs"
                >
                  → {s}
                </button>
              ))}
              <button
                onClick={() => handleDelete(task.id, task.title)}
                className="ml-auto rounded bg-red-100 px-2 py-1 text-xs text-red-700"
              >
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
