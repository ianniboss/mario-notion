import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

const PRESET_COLORS = [
  "#3B82F6", // Blue
  "#8B5CF6", // Purple
  "#10B981", // Green
  "#EF4444", // Red
  "#F59E0B", // Amber
  "#EC4899", // Pink
  "#06B6D4", // Cyan
  "#6366F1", // Indigo
];

export default function CategoryModal({ 
  open, 
  onOpenChange, 
  categories, 
  onCreateCategory, 
  onDeleteCategory 
}) {
  const [newCategory, setNewCategory] = useState({ name: "", color: PRESET_COLORS[0] });
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newCategory.name.trim()) {
      onCreateCategory(newCategory);
      setNewCategory({ name: "", color: PRESET_COLORS[0] });
      setIsAdding(false);
    }
  };

  const presetCategories = categories.filter(c => c.is_preset);
  const customCategories = categories.filter(c => !c.is_preset);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[450px]" data-testid="category-modal">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold font-['Manrope']">
            Manage Categories
          </DialogTitle>
        </DialogHeader>
        
        <div className="mt-4 space-y-6">
          {/* Preset Categories */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-3">Preset Categories</h3>
            <div className="flex flex-wrap gap-2" data-testid="preset-categories">
              {presetCategories.map(cat => (
                <Badge
                  key={cat.id}
                  variant="outline"
                  className="px-3 py-1.5"
                  style={{ borderColor: cat.color, color: cat.color }}
                  data-testid={`preset-category-${cat.id}`}
                >
                  <div 
                    className="w-2 h-2 rounded-full mr-2" 
                    style={{ backgroundColor: cat.color }}
                  />
                  {cat.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Custom Categories */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-500">Custom Categories</h3>
              {!isAdding && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsAdding(true)}
                  data-testid="add-category-button"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              )}
            </div>

            {/* Add new category form */}
            {isAdding && (
              <form onSubmit={handleSubmit} className="mb-4 p-4 bg-gray-50 rounded-lg" data-testid="add-category-form">
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="cat-name" className="text-xs">Name</Label>
                    <Input
                      id="cat-name"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                      placeholder="Category name"
                      className="h-9"
                      data-testid="category-name-input"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-xs">Color</Label>
                    <div className="flex gap-2 mt-1" data-testid="color-picker">
                      {PRESET_COLORS.map(color => (
                        <button
                          key={color}
                          type="button"
                          className={`w-7 h-7 rounded-full transition-transform ${
                            newCategory.color === color ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''
                          }`}
                          style={{ backgroundColor: color }}
                          onClick={() => setNewCategory({ ...newCategory, color })}
                          data-testid={`color-${color}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setIsAdding(false);
                        setNewCategory({ name: "", color: PRESET_COLORS[0] });
                      }}
                      data-testid="cancel-add-category"
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      size="sm"
                      disabled={!newCategory.name.trim()}
                      data-testid="save-category-button"
                    >
                      Save
                    </Button>
                  </div>
                </div>
              </form>
            )}

            {/* Custom categories list */}
            <div className="space-y-2" data-testid="custom-categories">
              {customCategories.length === 0 && !isAdding ? (
                <p className="text-sm text-gray-400 text-center py-4">
                  No custom categories yet
                </p>
              ) : (
                customCategories.map(cat => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
                    data-testid={`custom-category-${cat.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="font-medium text-gray-800">{cat.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-gray-400 hover:text-red-600"
                      onClick={() => onDeleteCategory(cat.id)}
                      data-testid={`delete-category-${cat.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Close button */}
        <div className="flex justify-end pt-4">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            data-testid="close-category-modal"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
