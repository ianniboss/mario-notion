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
  { id: "todo", title: "TO DO", color: "#C84C0C", icon: "🧱", subtitle: "Get started!" },
  { id: "in_progress", title: "IN PROGRESS", color: "#049CD8", icon: "🏃", subtitle: "Go Go Go!" },
  { id: "done", title: "DONE", color: "#43B047", icon: "🏁", subtitle: "Victory!" },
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

  const getPriorityIcon = (priority) => {
    const icons = {
      urgent: "⭐",
      high: "🔥",
      medium: "🍄",
      low: "🪙"
    };
    return icons[priority] || "🍄";
  };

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
    if (isToday(date)) return "TODAY!";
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
    <div 
      data-testid="kanban-view"
      className="min-h-screen"
      style={{
        background: 'linear-gradient(180deg, #5C94FC 0%, #9CC8FC 100%)',
      }}
    >
      {/* Floating Clouds */}
      <div className="absolute top-20 right-20 text-6xl opacity-80 cloud-float">☁️</div>
      <div className="absolute top-32 right-80 text-4xl opacity-60 cloud-float" style={{ animationDelay: '1.5s' }}>☁️</div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🚀</span>
          <h1 
            className="text-2xl font-bold text-white"
            style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '3px 3px 0 #000' }}
            data-testid="kanban-title"
          >
            WARP ZONE
          </h1>
        </div>
        <p 
          className="text-white mt-2 text-xl"
          style={{ fontFamily: "'VT323', monospace", textShadow: '1px 1px 0 #000' }}
        >
          Drag quests through the pipes!
        </p>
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
              {/* Column Header - Pipe Style */}
              <div 
                className="mb-4 p-4"
                style={{ 
                  background: column.color,
                  border: '4px solid #000',
                  boxShadow: '4px 4px 0 #000',
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{column.icon}</span>
                    <div>
                      <h3 
                        className="font-bold text-white text-xs"
                        style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '1px 1px 0 #000' }}
                      >
                        {column.title}
                      </h3>
                      <span 
                        className="text-white/80 text-sm"
                        style={{ fontFamily: "'VT323', monospace" }}
                      >
                        {column.subtitle}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span 
                      className="px-2 py-1 text-white font-bold"
                      style={{ 
                        background: '#000',
                        fontFamily: "'Press Start 2P', cursive",
                        fontSize: '10px',
                      }}
                    >
                      x{columnTasks.length}
                    </span>
                    <Button
                      size="icon"
                      className="h-8 w-8"
                      style={{
                        background: '#FAC000',
                        border: '3px solid #000',
                        borderRadius: '0',
                      }}
                      onClick={() => onNewTask(column.id)}
                      data-testid={`add-task-${column.id}`}
                    >
                      <Plus className="h-4 w-4 text-amber-800" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Task Cards */}
              <div 
                className="space-y-3 kanban-column min-h-[400px] p-3"
                style={{
                  background: 'rgba(0,0,0,0.1)',
                  border: '4px dashed rgba(0,0,0,0.3)',
                  borderRadius: '0',
                }}
                data-testid={`tasks-${column.id}`}
              >
                {columnTasks.length === 0 ? (
                  <div 
                    className="flex flex-col items-center justify-center h-32 text-center"
                    style={{
                      background: 'rgba(255,255,255,0.3)',
                      border: '4px dashed rgba(0,0,0,0.2)',
                    }}
                  >
                    <span className="text-3xl mb-2">🌟</span>
                    <p 
                      className="text-white/80 text-sm"
                      style={{ fontFamily: "'VT323', monospace", textShadow: '1px 1px 0 rgba(0,0,0,0.5)' }}
                    >
                      Drop quests here!
                    </p>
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
                        className={`task-card p-4 cursor-grab active:cursor-grabbing ${
                          draggedTask?.id === task.id ? 'opacity-50' : ''
                        }`}
                        style={{
                          background: '#FDF6E3',
                          border: '4px solid #000',
                          boxShadow: '3px 3px 0 #000',
                        }}
                        data-testid={`task-card-${task.id}`}
                      >
                        {/* Task Header */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 
                            className="font-bold text-gray-900 text-sm leading-tight"
                            style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
                          >
                            {task.title}
                          </h4>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-6 w-6 flex-shrink-0"
                                style={{ border: '2px solid #000' }}
                                data-testid={`task-menu-${task.id}`}
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" style={{ border: '3px solid #000', borderRadius: '0' }}>
                              <DropdownMenuItem 
                                onClick={() => onEditTask(task)}
                                data-testid={`edit-task-${task.id}`}
                                style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Quest
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-red-600"
                                onClick={() => onDeleteTask(task.id)}
                                data-testid={`delete-task-${task.id}`}
                                style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        {/* Description */}
                        {task.description && (
                          <p 
                            className="text-gray-600 mb-3 line-clamp-2"
                            style={{ fontFamily: "'VT323', monospace", fontSize: '16px' }}
                          >
                            {task.description}
                          </p>
                        )}

                        {/* Tags */}
                        <div className="flex items-center gap-1.5 flex-wrap mb-2">
                          <Badge className={`text-xs px-2 py-0.5 ${getPriorityClass(task.priority)}`}>
                            {getPriorityIcon(task.priority)} {task.priority}
                          </Badge>
                          {category && (
                            <Badge 
                              className="text-xs px-2 py-0.5"
                              style={{ 
                                background: category.color, 
                                color: '#FFF',
                                border: '2px solid #000',
                              }}
                            >
                              {category.name}
                            </Badge>
                          )}
                        </div>

                        {/* Due Date */}
                        {task.due_date && (
                          <div 
                            className={`flex items-center gap-1 text-xs px-2 py-1 w-fit ${
                              isDueSoon(task.due_date) && task.status !== "done" 
                                ? 'bg-red-500 text-white' 
                                : 'bg-amber-400 text-amber-900'
                            }`}
                            style={{ border: '2px solid #000', fontFamily: "'VT323', monospace", fontSize: '16px' }}
                          >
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

      {/* Ground Decoration */}
      <div 
        className="mt-8 h-8 w-full"
        style={{
          background: '#C84C0C',
          borderTop: '4px solid #000',
          backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 30px, #000 30px, #000 34px)',
        }}
      />
    </div>
  );
}
