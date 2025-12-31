import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp,
  Calendar,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format, parseISO, isToday, isPast } from "date-fns";

export default function DashboardView({ stats, tasks, categories, onEditTask, onNewTask }) {
  const recentTasks = tasks
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  const upcomingTasks = tasks
    .filter(t => t.due_date && t.status !== "done")
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
    .slice(0, 5);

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

  return (
    <div data-testid="dashboard-view">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight font-['Manrope']" data-testid="dashboard-title">
          Dashboard
        </h1>
        <p className="text-gray-500 mt-1">Track your tasks and productivity</p>
      </div>

      {/* Stats Grid - Bento Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-testid="stats-grid">
        <Card className="bento-card" data-testid="stat-total">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats?.total || 0}</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary" className="text-xs">
                {stats?.completion_rate || 0}% complete
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bento-card" data-testid="stat-in-progress">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats?.in_progress || 0}</div>
            <div className="flex items-center gap-1 mt-2 text-gray-500 text-sm">
              <Clock className="h-4 w-4" />
              <span>Active tasks</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bento-card" data-testid="stat-completed">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats?.done || 0}</div>
            <div className="flex items-center gap-1 mt-2 text-gray-500 text-sm">
              <CheckCircle2 className="h-4 w-4" />
              <span>Well done!</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bento-card" data-testid="stat-urgent">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Needs Attention</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{(stats?.urgent || 0) + (stats?.overdue || 0)}</div>
            <div className="flex items-center gap-1 mt-2 text-gray-500 text-sm">
              <AlertCircle className="h-4 w-4" />
              <span>{stats?.overdue || 0} overdue</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Tasks */}
        <Card className="lg:col-span-7 bento-card" data-testid="recent-tasks-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Tasks</CardTitle>
            <Button variant="ghost" size="sm" onClick={onNewTask} data-testid="add-task-from-recent">
              <span className="text-sm">Add Task</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            {recentTasks.length === 0 ? (
              <div className="empty-state py-8" data-testid="no-recent-tasks">
                <img 
                  src="https://images.unsplash.com/photo-1692889783742-7d99b124c402?w=200&h=200&fit=crop"
                  alt="No tasks"
                  className="w-24 h-24 rounded-lg object-cover mb-4 opacity-50"
                />
                <p className="text-gray-500">No tasks yet. Create your first task!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentTasks.map((task) => {
                  const category = getCategoryById(task.category_id);
                  return (
                    <div
                      key={task.id}
                      className="task-card p-4 border border-gray-100 rounded-lg cursor-pointer hover:border-gray-200"
                      onClick={() => onEditTask(task)}
                      data-testid={`recent-task-${task.id}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">{task.title}</h4>
                          {task.description && (
                            <p className="text-sm text-gray-500 truncate mt-0.5">{task.description}</p>
                          )}
                          <div className="flex items-center gap-2 mt-2 flex-wrap">
                            <Badge className={`text-xs ${getStatusClass(task.status)}`}>
                              {task.status.replace("_", " ")}
                            </Badge>
                            <Badge className={`text-xs ${getPriorityClass(task.priority)}`}>
                              {task.priority}
                            </Badge>
                            {category && (
                              <Badge 
                                variant="outline" 
                                className="text-xs"
                                style={{ borderColor: category.color, color: category.color }}
                              >
                                {category.name}
                              </Badge>
                            )}
                          </div>
                        </div>
                        {task.due_date && (
                          <div className={`text-xs flex items-center gap-1 ${isDueSoon(task.due_date) ? 'text-red-600' : 'text-gray-500'}`}>
                            <Calendar className="h-3 w-3" />
                            {formatDueDate(task.due_date)}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="lg:col-span-5 bento-card" data-testid="upcoming-tasks-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Deadlines
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingTasks.length === 0 ? (
              <div className="empty-state py-8" data-testid="no-upcoming-tasks">
                <TrendingUp className="h-12 w-12 text-gray-300 mb-3" />
                <p className="text-gray-500">No upcoming deadlines</p>
              </div>
            ) : (
              <div className="space-y-3">
                {upcomingTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 border border-gray-100 rounded-lg cursor-pointer hover:border-gray-200 transition-colors"
                    onClick={() => onEditTask(task)}
                    data-testid={`upcoming-task-${task.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate text-sm">{task.title}</h4>
                      <Badge className={`text-xs mt-1 ${getPriorityClass(task.priority)}`}>
                        {task.priority}
                      </Badge>
                    </div>
                    <div className={`text-sm font-medium ${isDueSoon(task.due_date) ? 'text-red-600' : 'text-gray-600'}`}>
                      {formatDueDate(task.due_date)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
