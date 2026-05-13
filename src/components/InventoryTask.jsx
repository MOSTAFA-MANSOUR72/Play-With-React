import { useState } from "react";
import { Button } from "./ui/button";
import { Trash2 } from "lucide-react";

// Reusable Inventory Task item
export default function InventoryTask({ taskName }) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="flex  items-center justify-between p-4 mb-2 border rounded-md bg-white">
      <span className={isCompleted ? "line-through text-muted-foreground" : ""}>
        {taskName}
      </span>
      <div className="flex items-center space-x-2">
        <Button
          size="sm"
          onClick={() => setIsCompleted((v) => !v)}
          variant={isCompleted ? "secondary" : "ghost"}
        >
          {isCompleted ? "Completed" : "Done"}
        </Button>
        <button
          onClick={() => setIsVisible(false)}
          aria-label="Remove task"
          className="p-1 rounded hover:bg-neutral-100"
        >
          <Trash2 className="h-4 w-4 text-gray-500" />
        </button>
      </div>
    </div>
  );
}
