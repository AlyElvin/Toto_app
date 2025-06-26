"use client"

import type { FilterType } from "@/types/todo"
import { Button } from "@/components/ui/button"

interface FilterButtonsProps {
  currentFilter: FilterType
  onFilterChange: (filter: FilterType) => void
  stats: {
    total: number
    active: number
    completed: number
  }
}

const filters: { key: FilterType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
]

export default function FilterButtons({ currentFilter, onFilterChange, stats }: FilterButtonsProps) {
  const getCount = (filter: FilterType) => {
    switch (filter) {
      case "all":
        return stats.total
      case "active":
        return stats.active
      case "completed":
        return stats.completed
    }
  }

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {filters.map(({ key, label }) => (
        <Button
          key={key}
          variant={currentFilter === key ? "default" : "outline"}
          onClick={() => onFilterChange(key)}
          className="flex items-center gap-2"
        >
          {label}
          <span className="bg-muted text-muted-foreground px-2 py-0.5 rounded-full text-xs">{getCount(key)}</span>
        </Button>
      ))}
    </div>
  )
}
