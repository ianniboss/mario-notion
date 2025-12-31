import { 
  LayoutDashboard, 
  Kanban, 
  List, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Settings,
  Tag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function Sidebar({ 
  collapsed, 
  onToggle, 
  currentView, 
  onViewChange,
  onNewTask,
  onManageCategories
}) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "kanban", label: "Kanban Board", icon: Kanban },
    { id: "list", label: "List View", icon: List },
  ];

  return (
    <TooltipProvider>
      <aside 
        className={`fixed left-0 top-0 h-screen bg-[#F7F7F5] border-r border-gray-200 flex flex-col transition-all duration-200 z-40 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
        data-testid="sidebar"
      >
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-gray-200">
          {!collapsed && (
            <h1 className="font-semibold text-lg text-gray-900 font-['Manrope']" data-testid="app-title">
              TaskFlow
            </h1>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="h-8 w-8 ml-auto"
            data-testid="sidebar-toggle"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* New Task Button */}
        <div className="p-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={onNewTask}
                className={`w-full justify-start gap-2 bg-gray-900 hover:bg-gray-800 text-white ${
                  collapsed ? 'px-3' : ''
                }`}
                data-testid="new-task-button"
              >
                <Plus className="h-4 w-4" />
                {!collapsed && <span>New Task</span>}
              </Button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">New Task</TooltipContent>}
          </Tooltip>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1" data-testid="sidebar-navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-gray-900 text-white' 
                        : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                    }`}
                    data-testid={`nav-${item.id}`}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </button>
                </TooltipTrigger>
                {collapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
              </Tooltip>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-gray-200 space-y-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={onManageCategories}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors"
                data-testid="manage-categories-button"
              >
                <Tag className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span>Categories</span>}
              </button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">Manage Categories</TooltipContent>}
          </Tooltip>
        </div>

        {/* User Avatar */}
        <div className="p-3 border-t border-gray-200">
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <img
              src="https://images.unsplash.com/photo-1576558656222-ba66febe3dec?w=100&h=100&fit=crop&crop=face"
              alt="User"
              className="h-9 w-9 rounded-full object-cover"
              data-testid="user-avatar"
            />
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">User</p>
                <p className="text-xs text-gray-500 truncate">Personal Workspace</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </TooltipProvider>
  );
}
