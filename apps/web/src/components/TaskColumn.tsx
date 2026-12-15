import { STATUSES, type Task } from "@/types/task";
import { type DragEvent } from "react";

type TaskColumnProps = {
  status: string;
  tasks: Task[];
  onMoved: (task: Task) => void;
};

export default function TaskColumn({
  status,
  tasks,
  onMoved,
}: TaskColumnProps) {
  async function handleMove(id: number, nextStatus: string) {
    const res = await fetch(`/api/tasks/${id}/status`, {
      method: "PATCH",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const moved: Task = await res.json();
    onMoved(moved);
  }

  function handleDragStart(e: DragEvent<HTMLLIElement>, id: number) {
    e.dataTransfer.setData("text/plain", String(id));
    console.log(`드래그 시작 : ${id}`);
  }

  function handleDragOver(e: DragEvent<HTMLElement>) {
    e.preventDefault();
  }
  function handleDrop(e: DragEvent<HTMLElement>) {
    const id = e.dataTransfer.getData("text/plain");
    console.log(`놓음: ${id}번 카드 → ${status}`);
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
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
