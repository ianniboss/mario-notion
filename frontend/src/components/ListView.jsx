import { useState } from "react";
import { Plus, Search, Filter, Calendar, MoreHorizontal, Edit, Trash2, CheckCircle2 } from "lucide-react";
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

  const getPriorityClass = (priority) => {
    const classes = {
      urgent: "priority-urgent",
      high: "priority-high",
      medium: "priority-medium",
      low: "priority-low"
    };
    return classes[priority] || classes.medium;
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
    if (isToday(date)) return "Today";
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
    <div data-testid="list-view">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight font-['Manrope']" data-testid="list-title">
          All Tasks
        </h1>
        <p className="text-gray-500 mt-1">Manage and filter your tasks</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6" data-testid="list-filters">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="search-input"
          />
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]" data-testid="status-filter">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="todo">To Do</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-[140px]" data-testid="priority-filter">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[140px]" data-testid="category-filter">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button onClick={onNewTask} data-testid="add-task-list">
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      {/* Tasks Table */}
      {filteredTasks.length === 0 ? (
        <div className="empty-state py-16 border border-gray-200 rounded-lg" data-testid="no-tasks-found">
          <img 
            src="https://images.unsplash.com/photo-1692889783742-7d99b124c402?w=200&h=200&fit=crop"
            alt="No tasks"
            className="w-24 h-24 rounded-lg object-cover mb-4 opacity-50"
          />
          <p className="text-gray-500 text-lg mb-2">No tasks found</p>
          <p className="text-gray-400 text-sm">Try adjusting your filters or create a new task</p>
        </div>
      ) : (
        <div className="border border-gray-200 rounded-lg overflow-hidden" data-testid="tasks-table">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12"></TableHead>
                <TableHead>Task</TableHead>
                <TableHead className="w-32">Status</TableHead>
                <TableHead className="w-28">Priority</TableHead>
                <TableHead className="w-32">Category</TableHead>
                <TableHead className="w-32">Due Date</TableHead>
                <TableHead className="w-16"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => {
                const category = getCategoryById(task.category_id);
                
                return (
                  <TableRow 
                    key={task.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    data-testid={`table-row-${task.id}`}
                  >
                    <TableCell>
                      <Checkbox
                        checked={task.status === "done"}
                        onCheckedChange={() => toggleTaskDone(task)}
                        data-testid={`checkbox-${task.id}`}
                      />
                    </TableCell>
                    <TableCell onClick={() => onEditTask(task)}>
                      <div>
                        <p className={`font-medium ${task.status === "done" ? "line-through text-gray-400" : "text-gray-900"}`}>
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="text-sm text-gray-500 truncate max-w-md">
                            {task.description}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`text-xs ${getStatusClass(task.status)}`}>
                        {task.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={`text-xs ${getPriorityClass(task.priority)}`}>
                        {task.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {category ? (
                        <Badge 
                          variant="outline" 
                          className="text-xs"
                          style={{ borderColor: category.color, color: category.color }}
                        >
                          {category.name}
                        </Badge>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className={`text-sm ${
                        isDueSoon(task.due_date) && task.status !== "done" 
                          ? 'text-red-600 font-medium' 
                          : 'text-gray-600'
                      }`}>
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
                            data-testid={`row-menu-${task.id}`}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem 
                            onClick={() => onEditTask(task)}
                            data-testid={`row-edit-${task.id}`}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => onDeleteTask(task.id)}
                            data-testid={`row-delete-${task.id}`}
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
      <div className="mt-4 text-sm text-gray-500" data-testid="results-count">
        Showing {filteredTasks.length} of {tasks.length} tasks
      </div>
    </div>
  );
}
