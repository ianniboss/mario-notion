# TaskFlow - Notion-Style Task Manager PRD

## Original Problem Statement
Build a Notion-style task manager where users can add, edit, complete, and delete tasks. Include categories or priorities, due dates, and a dashboard showing tasks by status.

## User Choices
- **Authentication**: No authentication (single user, local)
- **Categories**: Both preset + custom categories
- **Priority Levels**: 4 levels (Urgent, High, Medium, Low)
- **Views**: Both Kanban and List views
- **Design**: Minimal/feature-rich, modern professional dashboard

## Architecture
- **Backend**: FastAPI + MongoDB
- **Frontend**: React + Shadcn UI + Tailwind CSS
- **Database**: MongoDB with collections for tasks and categories

## User Personas
1. **Individual Professional** - Needs clean, efficient task tracking
2. **Personal User** - Organizes daily tasks with categories and priorities

## Core Requirements (Static)
- CRUD operations for tasks (Create, Read, Update, Delete)
- Task properties: title, description, status, priority, category, due date
- Dashboard with statistics overview
- Kanban board with drag-and-drop functionality
- List view with filtering and search
- Category management (preset + custom)

## What's Been Implemented (December 31, 2025)

### Mario Theme Update (January 2025)
- Super Mario Bros retro color scheme (brick brown, sky blue, green pipes)
- Full themed UI with Mario backgrounds, icons, and visual elements
- Retro pixel fonts (Press Start 2P, VT323)
- Mario-style sidebar with pipe decorations
- Themed naming: World Map (Dashboard), Warp Zone (Kanban), Item Box (List)
- Priority icons: ⭐ Star Power (urgent), 🔥 Fire Flower (high), 🍄 Mushroom (medium), 🪙 Coin (low)
- Status icons: 🧱 Brick (todo), 🏃 Running (in_progress), 🏁 Cleared (done)
- Question Block styled "New Quest" button and modal
- Floating clouds, brick ground decoration, pipe-styled scrollbar

### Backend API Endpoints
- `GET /api/` - Health check
- `GET /api/tasks` - List all tasks with optional filters
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get single task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/categories` - List all categories
- `POST /api/categories` - Create custom category
- `DELETE /api/categories/{id}` - Delete custom category
- `GET /api/stats` - Dashboard statistics

### Frontend Components
- Sidebar with collapsible navigation
- Dashboard view with bento-grid stats
- Kanban board with drag-and-drop
- List view with filters (status, priority, category, search)
- Task modal for create/edit
- Category modal for management
- Toast notifications via Sonner

### Features Completed
- ✅ Task CRUD operations
- ✅ 4 priority levels (Urgent, High, Medium, Low)
- ✅ 3 status types (To Do, In Progress, Done)
- ✅ Preset categories (Work, Personal, Shopping, Health)
- ✅ Custom category creation/deletion
- ✅ Due date picker with calendar
- ✅ Dashboard statistics (total, in progress, completed, overdue)
- ✅ Kanban board with drag-and-drop status change
- ✅ List view with multi-filter support
- ✅ Task completion via checkbox
- ✅ Responsive sidebar navigation

## Prioritized Backlog

### P0 (Critical) - DONE
- Task management CRUD ✅
- Dashboard overview ✅
- Kanban board ✅
- List view ✅

### P1 (High Priority) - Future
- Task sorting options
- Bulk task operations
- Task templates

### P2 (Medium Priority) - Future
- Task reminders/notifications
- Task comments
- Recurring tasks
- Export tasks to CSV

### P3 (Low Priority) - Future
- Dark mode toggle
- Keyboard shortcuts
- Task attachments
- Multi-user support

## Next Tasks List
1. Add task sorting (by date, priority, title)
2. Implement bulk task actions
3. Add dark mode support
4. Keyboard shortcuts for power users
