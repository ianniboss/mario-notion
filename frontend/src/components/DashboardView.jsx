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
    <div 
      data-testid="dashboard-view"
      className="min-h-screen"
      style={{
        background: 'linear-gradient(180deg, #5C94FC 0%, #9CC8FC 100%)',
      }}
    >
      {/* Floating Clouds */}
      <div className="absolute top-20 right-20 text-6xl opacity-80 cloud-float">☁️</div>
      <div className="absolute top-40 right-60 text-4xl opacity-60 cloud-float" style={{ animationDelay: '1s' }}>☁️</div>
      <div className="absolute top-16 right-96 text-5xl opacity-70 cloud-float" style={{ animationDelay: '2s' }}>☁️</div>

      {/* Header */}
      <div className="mb-8 relative">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🏰</span>
          <h1 
            className="text-2xl font-bold text-white retro-text"
            style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '3px 3px 0 #000' }}
            data-testid="dashboard-title"
          >
            WORLD MAP
          </h1>
        </div>
        <p 
          className="text-white mt-2 text-xl"
          style={{ fontFamily: "'VT323', monospace", textShadow: '1px 1px 0 #000' }}
        >
          Track your quests and collect coins!
        </p>
      </div>

      {/* Stats Grid - Mario Blocks Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-testid="stats-grid">
        {/* Total Tasks - Question Block */}
        <div 
          className="p-5 question-block"
          style={{
            background: '#FAC000',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
          }}
          data-testid="stat-total"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">❓</span>
            <span 
              className="text-xs text-amber-800"
              style={{ fontFamily: "'Press Start 2P', cursive" }}
            >
              TOTAL
            </span>
          </div>
          <div 
            className="text-4xl font-bold text-amber-900"
            style={{ fontFamily: "'Press Start 2P', cursive" }}
          >
            {stats?.total || 0}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-lg">🪙</span>
            <span className="text-amber-800" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>
              {stats?.completion_rate || 0}% collected
            </span>
          </div>
        </div>

        {/* In Progress - Brick Block */}
        <div 
          className="p-5"
          style={{
            background: 'linear-gradient(180deg, #049CD8 0%, #0370A0 100%)',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
          }}
          data-testid="stat-in-progress"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🏃</span>
            <span 
              className="text-xs text-white"
              style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '1px 1px 0 #000' }}
            >
              RUNNING
            </span>
          </div>
          <div 
            className="text-4xl font-bold text-white"
            style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '2px 2px 0 #000' }}
          >
            {stats?.in_progress || 0}
          </div>
          <div className="flex items-center gap-1 mt-2 text-blue-100" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>
            <Clock className="h-5 w-5" />
            <span>Active quests</span>
          </div>
        </div>

        {/* Completed - Pipe Block */}
        <div 
          className="p-5"
          style={{
            background: 'linear-gradient(180deg, #43B047 0%, #2D8B30 100%)',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
          }}
          data-testid="stat-completed"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🏁</span>
            <span 
              className="text-xs text-white"
              style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '1px 1px 0 #000' }}
            >
              CLEARED
            </span>
          </div>
          <div 
            className="text-4xl font-bold text-white"
            style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '2px 2px 0 #000' }}
          >
            {stats?.done || 0}
          </div>
          <div className="flex items-center gap-1 mt-2 text-green-100" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>
            <span className="text-lg">🎉</span>
            <span>Well done!</span>
          </div>
        </div>

        {/* Urgent - Fire Block */}
        <div 
          className="p-5"
          style={{
            background: 'linear-gradient(180deg, #E52521 0%, #B01B18 100%)',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
          }}
          data-testid="stat-urgent"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🔥</span>
            <span 
              className="text-xs text-white"
              style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '1px 1px 0 #000' }}
            >
              BOSS FIGHT
            </span>
          </div>
          <div 
            className="text-4xl font-bold text-white"
            style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '2px 2px 0 #000' }}
          >
            {(stats?.urgent || 0) + (stats?.overdue || 0)}
          </div>
          <div className="flex items-center gap-1 mt-2 text-red-100" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>
            <AlertCircle className="h-5 w-5" />
            <span>{stats?.overdue || 0} overdue</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Tasks - Brick themed */}
        <div 
          className="lg:col-span-7 p-6"
          style={{
            background: 'linear-gradient(180deg, #E09050 0%, #C84C0C 100%)',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
          }}
          data-testid="recent-tasks-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📜</span>
              <h2 
                className="text-white text-sm"
                style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '2px 2px 0 #000' }}
              >
                QUEST LOG
              </h2>
            </div>
            <Button 
              onClick={onNewTask} 
              className="mario-btn"
              data-testid="add-task-from-recent"
            >
              <span>+ NEW</span>
            </Button>
          </div>
          
          {recentTasks.length === 0 ? (
            <div className="empty-state py-8" data-testid="no-recent-tasks">
              <div className="pipe-top" />
              <div className="pipe-body flex items-center justify-center">
                <span className="text-4xl">🌟</span>
              </div>
              <p className="text-white mt-4" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                No quests yet. Start your adventure!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task) => {
                const category = getCategoryById(task.category_id);
                return (
                  <div
                    key={task.id}
                    className="task-card p-4 cursor-pointer"
                    style={{
                      background: '#FDF6E3',
                      border: '4px solid #000',
                      boxShadow: '3px 3px 0 #000',
                    }}
                    onClick={() => onEditTask(task)}
                    data-testid={`recent-task-${task.id}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 
                          className="font-bold text-gray-900 truncate"
                          style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
                        >
                          {task.title}
                        </h4>
                        {task.description && (
                          <p className="text-gray-600 truncate mt-0.5" style={{ fontFamily: "'VT323', monospace" }}>
                            {task.description}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          <Badge className={`text-xs ${getStatusClass(task.status)}`}>
                            {getStatusIcon(task.status)} {task.status.replace("_", " ")}
                          </Badge>
                          <Badge className={`text-xs ${getPriorityClass(task.priority)}`}>
                            {getPriorityIcon(task.priority)} {task.priority}
                          </Badge>
                          {category && (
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
                          )}
                        </div>
                      </div>
                      {task.due_date && (
                        <div 
                          className={`text-sm flex items-center gap-1 px-2 py-1 ${isDueSoon(task.due_date) ? 'bg-red-500 text-white' : 'bg-amber-400 text-amber-900'}`}
                          style={{ border: '2px solid #000', fontFamily: "'VT323', monospace" }}
                        >
                          <Calendar className="h-4 w-4" />
                          {formatDueDate(task.due_date)}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Upcoming Deadlines - Castle themed */}
        <div 
          className="lg:col-span-5 p-6"
          style={{
            background: 'linear-gradient(180deg, #8B4513 0%, #5D2E0C 100%)',
            border: '4px solid #000',
            boxShadow: '4px 4px 0 #000',
          }}
          data-testid="upcoming-tasks-card"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">⏰</span>
            <h2 
              className="text-white text-sm"
              style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '2px 2px 0 #000' }}
            >
              TIME LIMIT
            </h2>
          </div>
          
          {upcomingTasks.length === 0 ? (
            <div className="empty-state py-8" data-testid="no-upcoming-tasks">
              <span className="text-6xl mb-4">🌈</span>
              <p className="text-amber-200" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                No time limits set!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-3 cursor-pointer transition-transform hover:translate-y-[-2px]"
                  style={{
                    background: '#FDF6E3',
                    border: '3px solid #000',
                    boxShadow: '2px 2px 0 #000',
                  }}
                  onClick={() => onEditTask(task)}
                  data-testid={`upcoming-task-${task.id}`}
                >
                  <div className="flex-1 min-w-0">
                    <h4 
                      className="font-bold text-gray-900 truncate"
                      style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
                    >
                      {task.title}
                    </h4>
                    <Badge className={`text-xs mt-1 ${getPriorityClass(task.priority)}`}>
                      {getPriorityIcon(task.priority)} {task.priority}
                    </Badge>
                  </div>
                  <div 
                    className={`text-sm font-bold px-2 py-1 ${isDueSoon(task.due_date) ? 'bg-red-500 text-white' : 'bg-amber-400 text-amber-900'}`}
                    style={{ border: '2px solid #000', fontFamily: "'VT323', monospace" }}
                  >
                    {formatDueDate(task.due_date)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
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
