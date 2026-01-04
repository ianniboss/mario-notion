import { useState, useEffect } from "react";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function TaskModal({ open, onOpenChange, task, categories, onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    category_id: "none",
    due_date: null,
  });

  const isEditing = task?.id;

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "todo",
        priority: task.priority || "medium",
        category_id: task.category_id || "none",
        due_date: task.due_date ? new Date(task.due_date) : null,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        status: "todo",
        priority: "medium",
        category_id: "none",
        due_date: null,
      });
    }
  }, [task, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const submitData = {
      ...formData,
      category_id: formData.category_id === "none" ? null : formData.category_id || null,
      due_date: formData.due_date ? formData.due_date.toISOString() : null,
    };
    
    onSubmit(submitData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="sm:max-w-[500px]" 
        style={{
          background: 'linear-gradient(180deg, #FAC000 0%, #E0A000 100%)',
          border: '6px solid #000',
          boxShadow: '8px 8px 0 #000',
          borderRadius: '0',
        }}
        data-testid="task-modal"
      >
        <DialogHeader>
          <DialogTitle 
            className="text-xl text-amber-900 flex items-center gap-2"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px', textShadow: '1px 1px 0 #FFF' }}
          >
            <span className="text-2xl">{isEditing ? "✏️" : "❓"}</span>
            {isEditing ? "EDIT QUEST" : "NEW QUEST"}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          {/* Title */}
          <div className="space-y-2">
            <Label 
              htmlFor="title"
              style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', color: '#5D2E0C' }}
            >
              QUEST NAME *
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter quest name..."
              required
              className="pixel-input"
              data-testid="task-title-input"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label 
              htmlFor="description"
              style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', color: '#5D2E0C' }}
            >
              DETAILS
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Quest details..."
              rows={3}
              className="pixel-input"
              style={{ minHeight: '80px' }}
              data-testid="task-description-input"
            />
          </div>

          {/* Status & Priority Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', color: '#5D2E0C' }}>
                STATUS
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger 
                  style={{ border: '4px solid #000', borderRadius: '0', background: '#FDF6E3', fontFamily: "'VT323', monospace", fontSize: '18px' }}
                  data-testid="task-status-select"
                >
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent style={{ border: '3px solid #000', borderRadius: '0' }}>
                  <SelectItem value="todo">🧱 To Do</SelectItem>
                  <SelectItem value="in_progress">🏃 Running</SelectItem>
                  <SelectItem value="done">🏁 Cleared</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', color: '#5D2E0C' }}>
                POWER LEVEL
              </Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value })}
              >
                <SelectTrigger 
                  style={{ border: '4px solid #000', borderRadius: '0', background: '#FDF6E3', fontFamily: "'VT323', monospace", fontSize: '18px' }}
                  data-testid="task-priority-select"
                >
                  <SelectValue placeholder="Select power" />
                </SelectTrigger>
                <SelectContent style={{ border: '3px solid #000', borderRadius: '0' }}>
                  <SelectItem value="urgent">⭐ Star Power</SelectItem>
                  <SelectItem value="high">🔥 Fire Flower</SelectItem>
                  <SelectItem value="medium">🍄 Mushroom</SelectItem>
                  <SelectItem value="low">🪙 Coin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Category & Due Date Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', color: '#5D2E0C' }}>
                WORLD
              </Label>
              <Select
                value={formData.category_id}
                onValueChange={(value) => setFormData({ ...formData, category_id: value })}
              >
                <SelectTrigger 
                  style={{ border: '4px solid #000', borderRadius: '0', background: '#FDF6E3', fontFamily: "'VT323', monospace", fontSize: '18px' }}
                  data-testid="task-category-select"
                >
                  <SelectValue placeholder="Select world" />
                </SelectTrigger>
                <SelectContent style={{ border: '3px solid #000', borderRadius: '0' }}>
                  <SelectItem value="none">🌍 No World</SelectItem>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3" 
                          style={{ backgroundColor: cat.color, border: '1px solid #000' }}
                        />
                        {cat.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', color: '#5D2E0C' }}>
                TIME LIMIT
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                    style={{ 
                      border: '4px solid #000', 
                      borderRadius: '0', 
                      background: '#FDF6E3',
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                    data-testid="task-due-date-button"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.due_date ? format(formData.due_date, "PPP") : "Pick date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent 
                  className="w-auto p-0" 
                  align="start"
                  style={{ border: '4px solid #000', borderRadius: '0' }}
                >
                  <Calendar
                    mode="single"
                    selected={formData.due_date}
                    onSelect={(date) => setFormData({ ...formData, due_date: date })}
                    initialFocus
                    data-testid="task-calendar"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              style={{
                background: '#8B4513',
                color: 'white',
                border: '4px solid #000',
                boxShadow: '3px 3px 0 #000',
                borderRadius: '0',
                fontFamily: "'Press Start 2P', cursive",
                fontSize: '10px',
              }}
              data-testid="task-cancel-button"
            >
              CANCEL
            </Button>
            <Button 
              type="submit" 
              disabled={!formData.title.trim()}
              style={{
                background: '#43B047',
                color: 'white',
                border: '4px solid #000',
                boxShadow: '3px 3px 0 #000',
                borderRadius: '0',
                fontFamily: "'Press Start 2P', cursive",
                fontSize: '10px',
              }}
              data-testid="task-submit-button"
            >
              {isEditing ? "UPDATE" : "START!"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
