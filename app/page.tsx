"use client";

import { useTodos } from "@/hooks/useTodos";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import FilterButtons from "@/components/FilterButtons";
import TodoStats from "@/components/TodoStats";
import ThemeToggle from "@/components/ThemeToggle";

export default function TodoApp() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    stats,
    isLoading,
  } = useTodos();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Todo App
            </h1>
            <p className="text-muted-foreground">
              Stay organized and productive
            </p>
          </div>
          <ThemeToggle />
        </header>

        <main className="space-y-6">
          <TodoForm onSubmit={addTodo} />

          <FilterButtons
            currentFilter={filter}
            onFilterChange={setFilter}
            stats={stats}
          />

          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />

          <TodoStats stats={stats} onClearCompleted={clearCompleted} />
        </main>
      </div>
    </div>
  );
}
