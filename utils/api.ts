import type { Todo } from "@/types/todo";

export async function fetchInitialTodos(): Promise<Todo[]> {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=10"
    );
    if (!response.ok) {
      throw new Error("Failed to fetch todos");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching initial todos:", error);
    return [];
  }
}
