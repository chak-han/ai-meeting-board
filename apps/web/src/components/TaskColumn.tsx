import type { Task } from "@/types/task";

type TaskColumnProps = {
  status: string;
  tasks: Task[];
};

export default function TaskColumn({ status, tasks }: TaskColumnProps) {
  return (
    <section className="rounded-md bg-zinc-100 p-4 text-zinc-900">
      <h2 className="font-semibold">
        {status} ({tasks.length})
      </h2>
      <ul className="mt-2 space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="rounded-md bg-white p-3 shadow-sm">
            {task.title}
          </li>
        ))}
      </ul>
    </section>
  );
}
