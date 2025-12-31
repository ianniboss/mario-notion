import { useState } from "react";
import { Plus, MoreHorizontal, Calendar, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format, parseISO, isToday, isPast } from "date-fns";

const COLUMNS = [
  { id: "todo", title: "To Do", color: "#E5E7EB" },
  { id: "in_progress", title: "In Progress", color: "#DBEAFE" },
  { id: "done", title: "Done", color: "#DCFCE7" },
];

export default function KanbanBoard({ 
  tasks, 
  categories, 
  onStatusChange, 
  onEditTask, 
  onDeleteTask,
  onNewTask 
}) {
  const [draggedTask, setDraggedTask] = useState(null);

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const getCategoryById = (id) => categories.find(c => c.id === id);

  const getPriorityClass = (priority) => {
    const classes = {
      urgent: "priority-urgent",
      high: "priority-high",
      medium: "priority-medium",
      low: "priority-low"
    };
    return classes[priority] || classes.medium;
  };

  const formatDueDate = (dateStr) => {
    if (!dateStr) return null;
    const date = parseISO(dateStr);
    if (isToday(date)) return "Today";
    return format(date, "MMM d");
  };

  const isDueSoon = (dateStr) => {
    if (!dateStr) return false;
    const date = parseISO(dateStr);
    return isToday(date) || isPast(date);
  };

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, newStatus) => {
    e.preventDefault();
    if (draggedTask && draggedTask.status !== newStatus) {
      onStatusChange(draggedTask.id, newStatus);
    }
    setDraggedTask(null);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  return (
    <div data-testid="kanban-view">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight font-['Manrope']" data-testid="kanban-title">
          Kanban Board
        </h1>
        <p className="text-gray-500 mt-1">Drag and drop tasks between columns</p>
      </div>

      {/* Kanban Columns */}
      <div className="flex gap-6 overflow-x-auto pb-4 snap-x" data-testid="kanban-columns">
        {COLUMNS.map((column) => {
          const columnTasks = getTasksByStatus(column.id);
          
          return (
            <div
              key={column.id}
              className="flex-shrink-0 w-80 snap-start"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
              data-testid={`kanban-column-${column.id}`}
            >
              {/* Column Header */}
              <div 
                className="flex items-center justify-between mb-4 p-3 rounded-lg"
                style={{ backgroundColor: column.color }}
              >
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-800">{column.title}</h3>
                  <Badge variant="secondary" className="bg-white/50 text-gray-700">
                    {columnTasks.length}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => onNewTask(column.id)}
                  data-testid={`add-task-${column.id}`}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {/* Task Cards */}
              <div className="space-y-3 kanban-column min-h-[400px]" data-testid={`tasks-${column.id}`}>
                {columnTasks.length === 0 ? (
                  <div className="flex items-center justify-center h-32 border-2 border-dashed border-gray-200 rounded-lg">
                    <p className="text-gray-400 text-sm">Drop tasks here</p>
                  </div>
                ) : (
                  columnTasks.map((task) => {
                    const category = getCategoryById(task.category_id);
                    
                    return (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task)}
                        onDragEnd={handleDragEnd}
                        className={`task-card bg-white border border-gray-200 rounded-lg p-4 cursor-grab active:cursor-grabbing ${
                          draggedTask?.id === task.id ? 'opacity-50' : ''
                        }`}
                        data-testid={`task-card-${task.id}`}
                      >
                        {/* Task Header */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-medium text-gray-900 text-sm leading-tight">
                            {task.title}
                          </h4>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-6 w-6 flex-shrink-0"
                                data-testid={`task-menu-${task.id}`}
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={() => onEditTask(task)}
                                data-testid={`edit-task-${task.id}`}
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-red-600"
                                onClick={() => onDeleteTask(task.id)}
                                data-testid={`delete-task-${task.id}`}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        {/* Description */}
                        {task.description && (
                          <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                            {task.description}
                          </p>
                        )}

                        {/* Tags */}
                        <div className="flex items-center gap-1.5 flex-wrap mb-2">
                          <Badge className={`text-xs px-2 py-0 ${getPriorityClass(task.priority)}`}>
                            {task.priority}
                          </Badge>
                          {category && (
                            <Badge 
                              variant="outline" 
                              className="text-xs px-2 py-0"
                              style={{ borderColor: category.color, color: category.color }}
                            >
                              {category.name}
                            </Badge>
                          )}
                        </div>

                        {/* Due Date */}
                        {task.due_date && (
                          <div className={`flex items-center gap-1 text-xs ${
                            isDueSoon(task.due_date) && task.status !== "done" 
                              ? 'text-red-600' 
                              : 'text-gray-500'
                          }`}>
                            <Calendar className="h-3 w-3" />
                            {formatDueDate(task.due_date)}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
