import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { toast } from "sonner";
import Sidebar from "@/components/Sidebar";
import DashboardView from "@/components/DashboardView";
import KanbanBoard from "@/components/KanbanBoard";
import ListView from "@/components/ListView";
import TaskModal from "@/components/TaskModal";
import CategoryModal from "@/components/CategoryModal";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Dashboard({ initialView = "dashboard" }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentView, setCurrentView] = useState(initialView);
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Fetch data
  const fetchTasks = useCallback(async () => {
    try {
      const response = await axios.get(`${API}/tasks`);
      setTasks(response.data);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (error) {
      toast.error("Failed to fetch categories");
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const response = await axios.get(`${API}/stats`);
      setStats(response.data);
    } catch (error) {
      console.error("Failed to fetch stats");
    }
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchTasks(), fetchCategories(), fetchStats()]);
      setLoading(false);
    };
    loadData();
  }, [fetchTasks, fetchCategories, fetchStats]);

  // Task operations
  const handleCreateTask = async (taskData) => {
    try {
      await axios.post(`${API}/tasks`, taskData);
      toast.success("Task created successfully");
      fetchTasks();
      fetchStats();
      setTaskModalOpen(false);
    } catch (error) {
      toast.error("Failed to create task");
    }
  };

  const handleUpdateTask = async (taskId, taskData) => {
    try {
      await axios.put(`${API}/tasks/${taskId}`, taskData);
      toast.success("Task updated successfully");
      fetchTasks();
      fetchStats();
      setTaskModalOpen(false);
      setEditingTask(null);
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await axios.delete(`${API}/tasks/${taskId}`);
      toast.success("Task deleted successfully");
      fetchTasks();
      fetchStats();
    } catch (error) {
      toast.error("Failed to delete task");
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await axios.put(`${API}/tasks/${taskId}`, { status: newStatus });
      fetchTasks();
      fetchStats();
    } catch (error) {
      toast.error("Failed to update task status");
    }
  };

  // Category operations
  const handleCreateCategory = async (categoryData) => {
    try {
      await axios.post(`${API}/categories`, categoryData);
      toast.success("Category created successfully");
      fetchCategories();
      setCategoryModalOpen(false);
    } catch (error) {
      toast.error("Failed to create category");
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    try {
      await axios.delete(`${API}/categories/${categoryId}`);
      toast.success("Category deleted successfully");
      fetchCategories();
      fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to delete category");
    }
  };

  const openEditTask = (task) => {
    setEditingTask(task);
    setTaskModalOpen(true);
  };

  const openNewTask = (defaultStatus = "todo") => {
    setEditingTask({ status: defaultStatus });
    setTaskModalOpen(true);
  };

  const renderView = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-full" data-testid="loading-state">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      );
    }

    switch (currentView) {
      case "kanban":
        return (
          <KanbanBoard
            tasks={tasks}
            categories={categories}
            onStatusChange={handleStatusChange}
            onEditTask={openEditTask}
            onDeleteTask={handleDeleteTask}
            onNewTask={openNewTask}
          />
        );
      case "list":
        return (
          <ListView
            tasks={tasks}
            categories={categories}
            onEditTask={openEditTask}
            onDeleteTask={handleDeleteTask}
            onStatusChange={handleStatusChange}
            onNewTask={() => openNewTask("todo")}
          />
        );
      default:
        return (
          <DashboardView
            stats={stats}
            tasks={tasks}
            categories={categories}
            onEditTask={openEditTask}
            onNewTask={() => openNewTask("todo")}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-white" data-testid="dashboard-container">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        currentView={currentView}
        onViewChange={setCurrentView}
        onNewTask={() => openNewTask("todo")}
        onManageCategories={() => setCategoryModalOpen(true)}
      />
      
      <main 
        className={`flex-1 transition-all duration-200 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}
        data-testid="main-content"
      >
        <div className="p-6 md:p-10">
          {renderView()}
        </div>
      </main>

      <TaskModal
        open={taskModalOpen}
        onOpenChange={(open) => {
          setTaskModalOpen(open);
          if (!open) setEditingTask(null);
        }}
        task={editingTask}
        categories={categories}
        onSubmit={editingTask?.id 
          ? (data) => handleUpdateTask(editingTask.id, data)
          : handleCreateTask
        }
      />

      <CategoryModal
        open={categoryModalOpen}
        onOpenChange={setCategoryModalOpen}
        categories={categories}
        onCreateCategory={handleCreateCategory}
        onDeleteCategory={handleDeleteCategory}
      />
    </div>
  );
}
