import { 
  LayoutDashboard, 
  Kanban, 
  List, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Tag,
  Star,
  Gamepad2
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
    { id: "dashboard", label: "World Map", icon: LayoutDashboard },
    { id: "kanban", label: "Warp Zone", icon: Kanban },
    { id: "list", label: "Item Box", icon: List },
  ];

  return (
    <TooltipProvider>
      <aside 
        className={`fixed left-0 top-0 h-screen flex flex-col transition-all duration-200 z-40 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
        style={{
          background: 'linear-gradient(180deg, #00C800 0%, #00A800 50%, #006400 100%)',
          borderRight: '6px solid #000',
        }}
        data-testid="sidebar"
      >
        {/* Pipe Top Decoration */}
        <div 
          className="h-6 w-full"
          style={{
            background: '#00E800',
            borderBottom: '4px solid #000',
          }}
        />

        {/* Header */}
        <div className="p-4 flex items-center justify-between" style={{ borderBottom: '4px solid #000' }}>
          {!collapsed && (
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍄</span>
              <h1 
                className="font-bold text-white text-sm tracking-wider retro-text"
                style={{ fontFamily: "'Press Start 2P', cursive", textShadow: '2px 2px 0 #000' }}
                data-testid="app-title"
              >
                TaskFlow
              </h1>
            </div>
          )}
          {collapsed && <span className="text-2xl mx-auto">🍄</span>}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="h-8 w-8 ml-auto text-white hover:bg-green-700"
            style={{ border: '2px solid #000' }}
            data-testid="sidebar-toggle"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* New Task Button - Question Block Style */}
        <div className="p-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={onNewTask}
                className={`w-full justify-center gap-2 text-xs ${collapsed ? 'px-2' : ''}`}
                style={{
                  background: '#FAC000',
                  color: '#8B4513',
                  border: '4px solid #000',
                  boxShadow: '4px 4px 0 #000',
                  borderRadius: '0',
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: '9px',
                }}
                data-testid="new-task-button"
              >
                <span className="text-lg">❓</span>
                {!collapsed && <span>NEW QUEST</span>}
              </Button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">New Quest</TooltipContent>}
          </Tooltip>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-2" data-testid="sidebar-navigation">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            const icons = ['🏰', '🚀', '📦'];
            
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 text-sm font-medium transition-all`}
                    style={{
                      background: isActive ? '#E52521' : 'transparent',
                      color: 'white',
                      border: isActive ? '4px solid #000' : '4px solid transparent',
                      boxShadow: isActive ? '3px 3px 0 #000' : 'none',
                      borderRadius: '0',
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                      textShadow: '1px 1px 0 #000',
                    }}
                    data-testid={`nav-${item.id}`}
                  >
                    <span className="text-xl">{icons[index]}</span>
                    {!collapsed && <span>{item.label}</span>}
                  </button>
                </TooltipTrigger>
                {collapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
              </Tooltip>
            );
          })}
        </nav>

        {/* Power-Ups Section */}
        {!collapsed && (
          <div className="px-4 py-2">
            <p 
              className="text-xs text-green-200 mb-2"
              style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '8px' }}
            >
              POWER-UPS
            </p>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="p-3 space-y-2" style={{ borderTop: '4px solid #000' }}>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={onManageCategories}
                className="w-full flex items-center gap-3 px-3 py-2 text-white transition-all hover:bg-green-700"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '18px',
                  textShadow: '1px 1px 0 #000',
                }}
                data-testid="manage-categories-button"
              >
                <span className="text-xl">⭐</span>
                {!collapsed && <span>Power Stars</span>}
              </button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">Power Stars (Categories)</TooltipContent>}
          </Tooltip>
        </div>

        {/* Player Info - Mario Style */}
        <div className="p-3" style={{ borderTop: '4px solid #000', background: '#005000' }}>
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <div 
              className="h-10 w-10 flex items-center justify-center text-2xl"
              style={{
                background: '#E52521',
                border: '3px solid #000',
                borderRadius: '0',
              }}
            >
              🎮
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p 
                  className="text-white font-bold"
                  style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', textShadow: '1px 1px 0 #000' }}
                >
                  PLAYER 1
                </p>
                <p 
                  className="text-green-300 text-xs"
                  style={{ fontFamily: "'VT323', monospace" }}
                >
                  World 1-1
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Pipe Decoration */}
        <div 
          className="h-4 w-full"
          style={{
            background: '#00E800',
            borderTop: '4px solid #000',
          }}
        />
      </aside>
    </TooltipProvider>
  );
}
