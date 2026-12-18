import { allTodos, showTodos } from "@/lib/content";

/** A visible reminder for a missing fact. Rendered only in development or with NEXT_PUBLIC_SHOW_TODOS=true. */
export function TodoNote({ id }: { id: string }) {
  if (!showTodos()) return null;
  const todo = allTodos().find((t) => t.id === id);
  return (
    <p className="todo-note" role="note" data-todo={id}>
      TODO {id}: {todo ? todo.note : "Unknown todo id."}
    </p>
  );
}
