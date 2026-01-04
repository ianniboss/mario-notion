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
  "#E52521", // Mario Red
  "#049CD8", // Mario Blue
  "#FAC000", // Gold
  "#43B047", // Pipe Green
  "#8B4513", // Brown
  "#FF6B00", // Fire Orange
  "#9B59B6", // Purple
  "#00A8A8", // Teal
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
      <DialogContent 
        className="sm:max-w-[450px]" 
        style={{
          background: 'linear-gradient(180deg, #43B047 0%, #2D8B30 100%)',
          border: '6px solid #000',
          boxShadow: '8px 8px 0 #000',
          borderRadius: '0',
        }}
        data-testid="category-modal"
      >
        <DialogHeader>
          <DialogTitle 
            className="text-xl text-white flex items-center gap-2"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px', textShadow: '2px 2px 0 #000' }}
          >
            <span className="text-2xl">⭐</span>
            POWER STARS
          </DialogTitle>
        </DialogHeader>
        
        <div className="mt-4 space-y-6">
          {/* Preset Categories */}
          <div>
            <h3 
              className="text-white mb-3"
              style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', textShadow: '1px 1px 0 #000' }}
            >
              DEFAULT WORLDS
            </h3>
            <div className="flex flex-wrap gap-2" data-testid="preset-categories">
              {presetCategories.map(cat => (
                <Badge
                  key={cat.id}
                  className="px-3 py-1.5 text-white"
                  style={{ 
                    background: cat.color, 
                    border: '3px solid #000',
                    fontFamily: "'VT323', monospace",
                    fontSize: '16px',
                  }}
                  data-testid={`preset-category-${cat.id}`}
                >
                  🌟 {cat.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Custom Categories */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 
                className="text-white"
                style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '10px', textShadow: '1px 1px 0 #000' }}
              >
                CUSTOM WORLDS
              </h3>
              {!isAdding && (
                <Button
                  size="sm"
                  onClick={() => setIsAdding(true)}
                  style={{
                    background: '#FAC000',
                    color: '#5D2E0C',
                    border: '3px solid #000',
                    boxShadow: '2px 2px 0 #000',
                    borderRadius: '0',
                    fontFamily: "'Press Start 2P', cursive",
                    fontSize: '8px',
                  }}
                  data-testid="add-category-button"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  ADD
                </Button>
              )}
            </div>

            {/* Add new category form */}
            {isAdding && (
              <form 
                onSubmit={handleSubmit} 
                className="mb-4 p-4"
                style={{
                  background: '#FDF6E3',
                  border: '4px solid #000',
                  boxShadow: '3px 3px 0 #000',
                }}
                data-testid="add-category-form"
              >
                <div className="space-y-3">
                  <div>
                    <Label 
                      htmlFor="cat-name"
                      style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '8px', color: '#5D2E0C' }}
                    >
                      WORLD NAME
                    </Label>
                    <Input
                      id="cat-name"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                      placeholder="Enter name..."
                      className="pixel-input mt-1"
                      data-testid="category-name-input"
                    />
                  </div>
                  
                  <div>
                    <Label 
                      style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '8px', color: '#5D2E0C' }}
                    >
                      COLOR
                    </Label>
                    <div className="flex gap-2 mt-1 flex-wrap" data-testid="color-picker">
                      {PRESET_COLORS.map(color => (
                        <button
                          key={color}
                          type="button"
                          className={`w-8 h-8 transition-transform ${
                            newCategory.color === color ? 'scale-125' : ''
                          }`}
                          style={{ 
                            backgroundColor: color,
                            border: newCategory.color === color ? '4px solid #000' : '3px solid #000',
                            boxShadow: newCategory.color === color ? '2px 2px 0 #000' : 'none',
                          }}
                          onClick={() => setNewCategory({ ...newCategory, color })}
                          data-testid={`color-${color}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        setIsAdding(false);
                        setNewCategory({ name: "", color: PRESET_COLORS[0] });
                      }}
                      style={{
                        background: '#8B4513',
                        color: 'white',
                        border: '3px solid #000',
                        borderRadius: '0',
                        fontFamily: "'Press Start 2P', cursive",
                        fontSize: '8px',
                      }}
                      data-testid="cancel-add-category"
                    >
                      CANCEL
                    </Button>
                    <Button 
                      type="submit" 
                      size="sm"
                      disabled={!newCategory.name.trim()}
                      style={{
                        background: '#43B047',
                        color: 'white',
                        border: '3px solid #000',
                        borderRadius: '0',
                        fontFamily: "'Press Start 2P', cursive",
                        fontSize: '8px',
                      }}
                      data-testid="save-category-button"
                    >
                      CREATE
                    </Button>
                  </div>
                </div>
              </form>
            )}

            {/* Custom categories list */}
            <div className="space-y-2" data-testid="custom-categories">
              {customCategories.length === 0 && !isAdding ? (
                <div 
                  className="text-center py-4"
                  style={{
                    background: 'rgba(0,0,0,0.2)',
                    border: '3px dashed rgba(255,255,255,0.3)',
                  }}
                >
                  <span className="text-3xl mb-2 block">🌟</span>
                  <p 
                    className="text-white/80"
                    style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
                  >
                    No custom worlds yet!
                  </p>
                </div>
              ) : (
                customCategories.map(cat => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between p-3"
                    style={{
                      background: '#FDF6E3',
                      border: '3px solid #000',
                      boxShadow: '2px 2px 0 #000',
                    }}
                    data-testid={`custom-category-${cat.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-6 h-6" 
                        style={{ backgroundColor: cat.color, border: '2px solid #000' }}
                      />
                      <span 
                        className="font-bold text-gray-800"
                        style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
                      >
                        {cat.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-50"
                      style={{ border: '2px solid #000' }}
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
            onClick={() => onOpenChange(false)}
            style={{
              background: '#E52521',
              color: 'white',
              border: '4px solid #000',
              boxShadow: '3px 3px 0 #000',
              borderRadius: '0',
              fontFamily: "'Press Start 2P', cursive",
              fontSize: '10px',
            }}
            data-testid="close-category-modal"
          >
            CLOSE
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
