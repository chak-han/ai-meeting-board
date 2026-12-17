import { STATUSES, type Task } from "@/types/task";
import { SubmitEvent, useState, type DragEvent } from "react";

type TaskColumnProps = {
  status: string;
  tasks: Task[];
  onMoved: (task: Task) => void;
  onDeleted: (id: number) => void;
  onEdited: (task: Task) => void;
};

export default function TaskColumn({
  status,
  tasks,
  onMoved,
  onDeleted,
  onEdited,
}: TaskColumnProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState("");

  function startEdit(task: Task) {
    setEditingId(task.id);
    setDraft(task.title);
  }

  function cancelEdit() {
    setEditingId(null);
  }

  async function handleEdit(e: SubmitEvent<HTMLFormElement>, id: number) {
    e.preventDefault();
    if (draft.trim() === "") {
      return;
    }
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ title: draft }),
      });
      if (!res.ok) {
        alert(`카드 제목을 바꾸지 못했습니다. (${res.status})`);
        return;
      }
      const edited: Task = await res.json();
      onEdited(edited);
      setEditingId(null);
    } catch (error) {
      console.error(error);
      alert("서버에 연결할 수 없습니다. 네트워크를 확인해 주세요.");
    }
  }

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
            draggable={editingId !== task.id}
            onDragStart={(e) => handleDragStart(e, task.id)}
            className="cursor-grab rounded-md bg-white p-3 shadow-sm"
          >
            {editingId === task.id ? (
              <form
                onSubmit={(e) => handleEdit(e, task.id)}
                className="flex gap-1"
              >
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  autoFocus
                  className="min-w-0 flex-1 rounded border border-zinc-400 px-2 py-1"
                />
                <button
                  type="submit"
                  className="rounded bg-zinc-900 px-2 py-1 text-xs text-white"
                >
                  저장
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded bg-zinc-200 px-2 py-1 text-xs"
                >
                  취소
                </button>
              </form>
            ) : (
              <p>{task.title}</p>
            )}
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
                onClick={() => startEdit(task)}
                className="ml-auto rounded bg-zinc-200 px-2 py-1 text-xs"
              >
                수정
              </button>
              <button
                onClick={() => handleDelete(task.id, task.title)}
                className="rounded bg-red-100 px-2 py-1 text-xs text-red-700"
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
