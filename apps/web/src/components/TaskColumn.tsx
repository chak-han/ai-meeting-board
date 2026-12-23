import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { STATUSES, type Task } from "@/types/task";
import { SubmitEvent, useState, type DragEvent } from "react";
import { getCsrfToken } from "@/lib/csrf";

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
        headers: {
          "Content-type": "application/json",
          "X-XSRF-TOKEN": getCsrfToken(),
        },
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
        headers: {
          "Content-type": "application/json",
          "X-XSRF-TOKEN": getCsrfToken(),
        },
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
      const res = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
        headers: { "X-XSRF-TOKEN": getCsrfToken() },
      });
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
      className="flex flex-col gap-3 rounded-xl bg-muted p-3"
    >
      <h2 className="flex items-center gap-2 px-1 text-sm font-semibold">
        {status}
        <Badge variant="outline" className="bg-background">
          {tasks.length}
        </Badge>
      </h2>
      <ul className="flex flex-col gap-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            draggable={editingId !== task.id}
            onDragStart={(e) => handleDragStart(e, task.id)}
            className="cursor-grab active:cursor-grabbing"
          >
            <Card size="sm" className="gap-2 px-3">
              {editingId === task.id ? (
                <form
                  onSubmit={(e) => handleEdit(e, task.id)}
                  className="flex gap-1"
                >
                  <Input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    autoFocus
                  />
                  <Button type="submit" size="sm">
                    저장
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={cancelEdit}
                  >
                    취소
                  </Button>
                </form>
              ) : (
                <p className="font-medium">{task.title}</p>
              )}
              <div className="flex flex-wrap items-center gap-1">
                {STATUSES.filter((s) => s !== task.status).map((s) => (
                  <Button
                    key={s}
                    variant="outline"
                    size="xs"
                    onClick={() => handleMove(task.id, s)}
                  >
                    → {s}
                  </Button>
                ))}
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => startEdit(task)}
                  className="ml-auto"
                >
                  수정
                </Button>
                <Button
                  variant="destructive"
                  size="xs"
                  onClick={() => handleDelete(task.id, task.title)}
                >
                  삭제
                </Button>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
