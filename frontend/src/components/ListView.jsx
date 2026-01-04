import { useState } from "react";
import { Plus, Search, Calendar, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format, parseISO, isToday, isPast } from "date-fns";

export default function ListView({ 
  tasks, 
  categories, 
  onEditTask, 
  onDeleteTask, 
  onStatusChange,
  onNewTask 
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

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

  const getStatusIcon = (status) => {
    const icons = {
      todo: "🧱",
      in_progress: "🏃",
      done: "🏁"
    };
    return icons[status] || "🧱";
  };

  const getStatusClass = (status) => {
    const classes = {
      todo: "status-todo",
      in_progress: "status-in_progress",
      done: "status-done"
    };
    return classes[status] || classes.todo;
  };

  const formatDueDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = parseISO(dateStr);
    if (isToday(date)) return "TODAY!";
    return format(date, "MMM d, yyyy");
  };

  const isDueSoon = (dateStr) => {
    if (!dateStr) return false;
    const date = parseISO(dateStr);
    return isToday(date) || isPast(date);
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
    const matchesCategory = categoryFilter === "all" || task.category_id === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const toggleTaskDone = (task) => {
    const newStatus = task.status === "done" ? "todo" : "done";
    onStatusChange(task.id, newStatus);
  };

  return (
    <div 
      data-testid="list-view"
      className="min-h-screen"
      style={{
        background: 'linear-gradient(180deg, #5C94FC 0%, #9CC8FC 100%)',
      }}
    >
      {/* Floating Clouds */}
      <div className="absolute top-24 right-32 text-5xl opacity-70 cloud-float">☁️</div>
      <div className="absolute top-40 right-80 text-4xl opacity-50 cloud-float" style={{ animationDelay: '2s' }}>☁️</div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <span className="text-4xl">📦</span>
          <h1 
            className="text-2xl font-bold text-white"
            style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '3px 3px 0 #000' }}
            data-testid="list-title"
          >
            ITEM BOX
          </h1>
        </div>
        <p 
          className="text-white mt-2 text-xl"
          style={{ fontFamily: "'VT323', monospace", textShadow: '1px 1px 0 #000' }}
        >
          All your power-ups in one place!
        </p>
      </div>

      {/* Filters */}
      <div 
        className="flex flex-col sm:flex-row gap-4 mb-6 p-4"
        style={{
          background: 'rgba(0,0,0,0.2)',
          border: '4px solid #000',
        }}
        data-testid="list-filters"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
          <Input
            placeholder="Search quests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pixel-input"
            data-testid="search-input"
          />
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger 
              className="w-[140px]" 
              style={{ border: '3px solid #000', borderRadius: '0', fontFamily: "'VT323', monospace" }}
              data-testid="status-filter"
            >
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent style={{ border: '3px solid #000', borderRadius: '0' }}>
              <SelectItem value="all">🎮 All Status</SelectItem>
              <SelectItem value="todo">🧱 To Do</SelectItem>
              <SelectItem value="in_progress">🏃 In Progress</SelectItem>
              <SelectItem value="done">🏁 Done</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger 
              className="w-[140px]" 
              style={{ border: '3px solid #000', borderRadius: '0', fontFamily: "'VT323', monospace" }}
              data-testid="priority-filter"
            >
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent style={{ border: '3px solid #000', borderRadius: '0' }}>
              <SelectItem value="all">🎯 All Priority</SelectItem>
              <SelectItem value="urgent">⭐ Urgent</SelectItem>
              <SelectItem value="high">🔥 High</SelectItem>
              <SelectItem value="medium">🍄 Medium</SelectItem>
              <SelectItem value="low">🪙 Low</SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger 
              className="w-[140px]" 
              style={{ border: '3px solid #000', borderRadius: '0', fontFamily: "'VT323', monospace" }}
              data-testid="category-filter"
            >
              <SelectValue placeholder="World" />
            </SelectTrigger>
            <SelectContent style={{ border: '3px solid #000', borderRadius: '0' }}>
              <SelectItem value="all">🌍 All Worlds</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button 
            onClick={onNewTask} 
            className="mario-btn"
            data-testid="add-task-list"
          >
            <Plus className="h-4 w-4 mr-1" />
            NEW QUEST
          </Button>
        </div>
      </div>

      {/* Tasks Table */}
      {filteredTasks.length === 0 ? (
        <div 
          className="empty-state py-16"
          style={{
            background: 'rgba(255,255,255,0.9)',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
          }}
          data-testid="no-tasks-found"
        >
          <div className="pipe-top" />
          <div className="pipe-body flex items-center justify-center">
            <span className="text-4xl">❓</span>
          </div>
          <p 
            className="text-gray-800 text-lg mt-4"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '12px' }}
          >
            NO QUESTS FOUND
          </p>
          <p 
            className="text-gray-600 mt-2"
            style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
          >
            Try different filters or start a new adventure!
          </p>
        </div>
      ) : (
        <div 
          style={{
            background: '#FDF6E3',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
          }}
          data-testid="tasks-table"
        >
          <Table>
            <TableHeader>
              <TableRow style={{ background: '#C84C0C', borderBottom: '4px solid #000' }}>
                <TableHead className="w-12"></TableHead>
                <TableHead 
                  className="text-white"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', textShadow: '1px 1px 0 #000' }}
                >
                  QUEST
                </TableHead>
                <TableHead 
                  className="w-32 text-white"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', textShadow: '1px 1px 0 #000' }}
                >
                  STATUS
                </TableHead>
                <TableHead 
                  className="w-28 text-white"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', textShadow: '1px 1px 0 #000' }}
                >
                  POWER
                </TableHead>
                <TableHead 
                  className="w-32 text-white"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', textShadow: '1px 1px 0 #000' }}
                >
                  WORLD
                </TableHead>
                <TableHead 
                  className="w-32 text-white"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', textShadow: '1px 1px 0 #000' }}
                >
                  TIME
                </TableHead>
                <TableHead className="w-16"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => {
                const category = getCategoryById(task.category_id);
                
                return (
                  <TableRow 
                    key={task.id} 
                    className="hover:bg-amber-50 cursor-pointer"
                    style={{ borderBottom: '2px solid #000' }}
                    data-testid={`table-row-${task.id}`}
                  >
                    <TableCell>
                      <Checkbox
                        checked={task.status === "done"}
                        onCheckedChange={() => toggleTaskDone(task)}
                        style={{ border: '3px solid #000', borderRadius: '0' }}
                        data-testid={`checkbox-${task.id}`}
                      />
                    </TableCell>
                    <TableCell onClick={() => onEditTask(task)}>
                      <div>
                        <p 
                          className={`font-bold ${task.status === "done" ? "line-through text-gray-400" : "text-gray-900"}`}
                          style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
                        >
                          {task.title}
                        </p>
                        {task.description && (
                          <p 
                            className="text-gray-500 truncate max-w-md"
                            style={{ fontFamily: "'VT323', monospace", fontSize: '16px' }}
                          >
                            {task.description}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`text-xs ${getStatusClass(task.status)}`}>
                        {getStatusIcon(task.status)} {task.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={`text-xs ${getPriorityClass(task.priority)}`}>
                        {getPriorityIcon(task.priority)} {task.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {category ? (
                        <Badge 
                          className="text-xs"
                          style={{ 
                            background: category.color, 
                            color: '#FFF',
                            border: '2px solid #000',
                          }}
                        >
                          {category.name}
                        </Badge>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span 
                        className={`text-sm px-2 py-1 ${
                          isDueSoon(task.due_date) && task.status !== "done" 
                            ? 'bg-red-500 text-white' 
                            : ''
                        }`}
                        style={{ 
                          border: task.due_date ? '2px solid #000' : 'none',
                          fontFamily: "'VT323', monospace",
                          fontSize: '16px',
                        }}
                      >
                        {formatDueDate(task.due_date)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            style={{ border: '2px solid #000', borderRadius: '0' }}
                            data-testid={`row-menu-${task.id}`}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" style={{ border: '3px solid #000', borderRadius: '0' }}>
                          <DropdownMenuItem 
                            onClick={() => onEditTask(task)}
                            data-testid={`row-edit-${task.id}`}
                            style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Quest
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => onDeleteTask(task.id)}
                            data-testid={`row-delete-${task.id}`}
                            style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Results count */}
      <div 
        className="mt-4 text-white px-4 py-2 inline-block"
        style={{ 
          background: '#000',
          fontFamily: "'Press Start 2P', cursive",
          fontSize: '10px',
        }}
        data-testid="results-count"
      >
        QUESTS: {filteredTasks.length} / {tasks.length}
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
