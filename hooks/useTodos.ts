"use client";

import { useState, useEffect, useCallback } from "react";
import type { Todo, FilterType } from "@/types/todo";
import { useLocalStorage } from "./useLocalStorage";
import { fetchInitialTodos } from "@/utils/api";

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>("todos", []);
  const [filter, setFilter] = useState<FilterType>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeTodos = async () => {
      if (!isInitialized && todos.length === 0) {
        try {
          const initialTodos = await fetchInitialTodos();
          setTodos(initialTodos);
        } catch (error) {
          console.error("Failed to fetch initial todos:", error);
        }
        setIsInitialized(true);
      }
      setIsLoading(false);
    };

    initializeTodos();
  }, [isInitialized, todos.length, setTodos]);

  const addTodo = useCallback(
    (title: string) => {
      const newTodo: Todo = {
        id: Date.now(),
        title: title.trim(),
        completed: false,
      };
      setTodos((prevTodos) => [newTodo, ...prevTodos]);
    },
    [setTodos]
  );

  const updateTodo = useCallback(
    (id: number, updates: Partial<Todo>) => {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id ? { ...todo, ...updates } : todo
        )
      );
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id: number) => {
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id: number) => {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },
    [setTodos]
  );

  const clearCompleted = useCallback(() => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  }, [setTodos]);

  const filteredTodos = todos.filter((todo) => {
    switch (filter) {
      case "active":
        return !todo.completed;
      case "completed":
        return todo.completed;
      default:
        return true;
    }
  });

  const stats = {
    total: todos.length,
    active: todos.filter((todo) => !todo.completed).length,
    completed: todos.filter((todo) => todo.completed).length,
  };

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    stats,
    isLoading,
  };
}
