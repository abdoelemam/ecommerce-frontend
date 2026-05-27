"use client";

import { useState, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { ImagePlus, X, Loader2 } from "lucide-react";
import Image from "next/image";

interface TaxonomyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData) => void;
  type: "category" | "brand";
  data?: any; // Category or Brand object for editing
  categories?: any[]; // For parent category selection
  isLoading: boolean;
}

export function TaxonomyModal({
  isOpen,
  onClose,
  onSubmit,
  type,
  data,
  categories = [],
  isLoading
}: TaxonomyModalProps) {
  const [name, setName] = useState("");
  const [parentId, setParentId] = useState<string>("none");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Initialize form when editing
  useEffect(() => {
    if (data) {
      setName(data.name || "");
      
      const pId = typeof data.parentId === 'object' ? data.parentId?._id : data.parentId;
      setParentId(pId || "none");
      
      setImagePreview(data.image?.secure_url || null);
    } else {
      setName("");
      setParentId("none");
      setImageFile(null);
      setImagePreview(null);
    }
  }, [data, isOpen]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    
    if (type === "category" && parentId !== "none") {
      formData.append("parentId", parentId);
    }
    
    if (imageFile) {
      formData.append("image", imageFile);
    }

    onSubmit(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {data ? `Edit ${type}` : `Add New ${type}`}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleFormSubmit} className="space-y-6 pt-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Name
            </Label>
            <Input
              id="name"
              placeholder={`Enter ${type} name...`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 rounded-xl"
              required
            />
          </div>

          {/* Parent Category (Only for Categories) */}
          {type === "category" && (
            <div className="space-y-2">
              <Label htmlFor="parent" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Parent Category (Optional)
              </Label>
              <Select value={parentId} onValueChange={(val) => setParentId(val || "none")}>
                <SelectTrigger className="h-12 rounded-xl">
                  <span className={parentId && parentId !== "none" ? "" : "text-muted-foreground"}>
                    {parentId && parentId !== "none" ? categories.find(c => c._id === parentId)?.name : parentId === "none" ? "None (Root Category)" : "Select a parent..."}
                  </span>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None (Root Category)</SelectItem>
                  {(categories || [])
                    .filter(c => c._id !== data?._id) // Prevent self-parenting
                    .map((cat) => (
                      <SelectItem key={cat._id} value={cat._id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Image Upload Area */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {type === "brand" ? "Logo" : "Display Image"}
            </Label>
            
            <div className="relative group overflow-hidden rounded-2xl border-2 border-dashed border-border/60 hover:border-primary/50 transition-all aspect-video flex items-center justify-center bg-secondary/20">
              {imagePreview ? (
                <>
                  <Image 
                    src={imagePreview} 
                    alt="Preview" 
                    fill 
                    className="object-contain p-4 transition-transform group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                     <Button type="button" size="sm" variant="secondary" onClick={() => document.getElementById('image-upload')?.click()}>
                        Change
                     </Button>
                     <Button type="button" size="sm" variant="destructive" onClick={() => { setImageFile(null); setImagePreview(null); }}>
                        Remove
                     </Button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => document.getElementById('image-upload')?.click()}
                  className="flex flex-col items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <ImagePlus className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium">Click to upload image</span>
                </button>
              )}
              <input 
                id="image-upload" 
                type="file" 
                className="hidden" 
                accept="image/*"
                onChange={handleImageChange}
              />
            </div>
          </div>

          <DialogFooter className="gap-3 sm:gap-0">
            <Button type="button" variant="ghost" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="rounded-xl px-8 h-12 font-bold shadow-lg shadow-primary/20">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {data ? "Update" : "Create"} {type}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
