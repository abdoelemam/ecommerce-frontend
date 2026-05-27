"use client";

import { useState, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription 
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
  SelectValue 
} from "@/components/ui/select";
import { 
  ImagePlus, 
  X, 
  Loader2, 
  Plus, 
  Minus, 
  Tag, 
  Layers, 
  Palette, 
  Package, 
  DollarSign,
  AlertCircle
} from "lucide-react";
import Image from "next/image";
import { Product, ProductVariant } from "@/types/product";
import { Category } from "@/types/category";
import { Brand } from "@/types/brand";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData) => void;
  data?: Product | null;
  categories: Category[];
  brands: Brand[];
  isLoading: boolean;
}

export function ProductFormModal({
  isOpen,
  onClose,
  onSubmit,
  data,
  categories,
  brands,
  isLoading
}: ProductFormModalProps) {
  // Form State
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [variants, setVariants] = useState<Partial<ProductVariant>[]>([
    { color: "", size: "", stock: 0, priceDiff: 0 }
  ]);
  // Per-color image state: keyed by color name
  const [colorFiles, setColorFiles] = useState<Record<string, File[]>>({});
  const [colorPreviews, setColorPreviews] = useState<Record<string, string[]>>({});
  const [activeTab, setActiveTab] = useState("basic");

  // Get unique valid colors from variants
  const uniqueColors = Array.from(
    new Set(
      variants.map(v => v.color?.trim())
        .filter(c => c && c.toLowerCase() !== "n/a" && c.toLowerCase() !== "null" && c !== "") as string[]
    )
  );

  // Initialize form when editing
  useEffect(() => {
    if (data) {
      setName(data.name || "");
      setDescription(data.description || "");
      setPrice(data.price?.toString() || "");
      setDiscount(data.discount?.toString() || "0");
      setCategoryId(typeof data.categoryId === 'object' ? (data.categoryId as any)._id : data.categoryId || "");
      setBrandId(typeof data.brandId === 'object' ? (data.brandId as any)._id : data.brandId || "");
      setVariants(data.variants?.length ? data.variants : [{ color: "", size: "", stock: 0, priceDiff: 0 }]);
      
      // Initialize color previews from existing variant images
      const existingPreviews: Record<string, string[]> = {};
      if (data.variants) {
        const seenColors = new Set<string>();
        for (const v of data.variants) {
          const color = v.color?.trim();
          if (color && !seenColors.has(color) && v.images && v.images.length > 0) {
            existingPreviews[color] = v.images.map(img => img.secure_url);
            seenColors.add(color);
          }
        }
      }
      // Fallback: if no per-color images, show product-level images under "General"
      if (Object.keys(existingPreviews).length === 0 && data.images?.length) {
        existingPreviews["__general__"] = data.images.map(img => img.secure_url);
      }
      setColorPreviews(existingPreviews);
      setColorFiles({});
    } else {
      setName("");
      setDescription("");
      setPrice("");
      setDiscount("0");
      setCategoryId("");
      setBrandId("");
      setVariants([{ color: "", size: "", stock: 0, priceDiff: 0 }]);
      setColorFiles({});
      setColorPreviews({});
    }
  }, [data, isOpen]);

  const handleColorImageChange = (color: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    const currentPreviews = colorPreviews[color] || [];
    const currentFiles = colorFiles[color] || [];
    
    if (selectedFiles.length + currentPreviews.length > 5) {
      alert(`You can only upload up to 5 images per color`);
      return;
    }

    setColorFiles(prev => ({ ...prev, [color]: [...currentFiles, ...selectedFiles] }));
    const newPreviews = selectedFiles.map(file => URL.createObjectURL(file));
    setColorPreviews(prev => ({ ...prev, [color]: [...currentPreviews, ...newPreviews] }));
  };

  const removeColorImage = (color: string, index: number) => {
    const previews = colorPreviews[color] || [];
    const files = colorFiles[color] || [];
    const existingCount = previews.length - files.length;

    if (index >= existingCount) {
      const fileIndex = index - existingCount;
      setColorFiles(prev => ({
        ...prev,
        [color]: files.filter((_, i) => i !== fileIndex)
      }));
    }
    setColorPreviews(prev => ({
      ...prev,
      [color]: previews.filter((_, i) => i !== index)
    }));
  };

  const addVariant = () => {
    setVariants([...variants, { color: "", size: "", stock: 0, priceDiff: 0 }]);
  };

  const removeVariant = (index: number) => {
    if (variants.length === 1) return;
    setVariants(variants.filter((_, i) => i !== index));
  };

  const updateVariant = (index: number, field: keyof ProductVariant, value: any) => {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setVariants(newVariants);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("discount", discount);
    formData.append("categoryId", categoryId);
    if (brandId) formData.append("brandId", brandId);
    
    // Stringify variants for the backend
    formData.append("variants", JSON.stringify(variants));

    // Build flat file array and colorImageMapping
    // colorImageMapping: { "Red": [0, 1, 2], "Blue": [3, 4] }
    const allFiles: File[] = [];
    const mapping: Record<string, number[]> = {};
    
    for (const color of uniqueColors) {
      const files = colorFiles[color] || [];
      if (files.length > 0) {
        const startIdx = allFiles.length;
        mapping[color] = files.map((_, i) => startIdx + i);
        allFiles.push(...files);
      }
    }

    // Also handle "general" files if no colors defined
    const generalFiles = colorFiles["__general__"] || [];
    if (generalFiles.length > 0) {
      allFiles.push(...generalFiles);
    }

    allFiles.forEach(file => {
      formData.append("images", file);
    });

    if (Object.keys(mapping).length > 0) {
      formData.append("colorImageMapping", JSON.stringify(mapping));
    }

    onSubmit(formData);
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-hidden flex flex-col p-0 rounded-3xl border-none shadow-2xl">
        <DialogHeader className="p-8 pb-4 bg-gradient-to-r from-primary/5 to-transparent">
          <DialogTitle className="text-3xl font-black tracking-tighter">
            {data ? "Update Product" : "Add Product"}
          </DialogTitle>
          <DialogDescription>
            Configure your product details, inventory, and aesthetic presentation.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleFormSubmit} className="flex-1 overflow-hidden flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <div className="px-8 border-b">
              <TabsList className="bg-transparent h-12 gap-6">
                <TabsTrigger value="basic" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 font-bold">
                  Basic Details
                </TabsTrigger>
                <TabsTrigger value="inventory" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 font-bold">
                  Inventory & Variants
                </TabsTrigger>
                <TabsTrigger value="media" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 font-bold">
                  Media Gallery
                </TabsTrigger>
              </TabsList>
            </div>

            <ScrollArea className="flex-1 p-8">
              {/* Basic Details Tab */}
              <TabsContent value="basic" className="mt-0 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="grid gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Product Name</Label>
                    <Input 
                      placeholder="e.g. Premium Leather Jacket" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)}
                      className="h-12 rounded-xl bg-secondary/20 border-none focus-visible:ring-primary"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Base Price ($)</Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          type="number" 
                          placeholder="0.00" 
                          value={price} 
                          onChange={(e) => setPrice(e.target.value)}
                          className="h-12 pl-10 rounded-xl bg-secondary/20 border-none"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Discount (%)</Label>
                      <div className="relative">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          type="number" 
                          placeholder="0" 
                          value={discount} 
                          onChange={(e) => setDiscount(e.target.value)}
                          className="h-12 pl-10 rounded-xl bg-secondary/20 border-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Category</Label>
                      <Select value={categoryId} onValueChange={(val) => setCategoryId(val || "")} required>
                        <SelectTrigger className="h-12 rounded-xl bg-secondary/20 border-none">
                          <span className={categoryId ? "" : "text-muted-foreground"}>
                            {categoryId ? categories.find(c => c._id === categoryId)?.name : "Select Category"}
                          </span>
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {categories.map(cat => (
                            <SelectItem key={cat._id} value={cat._id}>{cat.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Brand</Label>
                      <Select value={brandId} onValueChange={(val) => setBrandId(val || "")}>
                         <SelectTrigger className="h-12 rounded-xl bg-secondary/20 border-none">
                          <span className={brandId ? "" : "text-muted-foreground"}>
                            {brandId && brandId !== "none" ? brands.find(b => b._id === brandId)?.name : brandId === "none" ? "Generic / No Brand" : "Select Brand"}
                          </span>
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="none">Generic / No Brand</SelectItem>
                          {brands.map(brand => (
                            <SelectItem key={brand._id} value={brand._id}>{brand.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Description</Label>
                    <Textarea 
                      placeholder="Tell the story of this product..." 
                      value={description} 
                      onChange={(e) => setDescription(e.target.value)}
                      className="min-h-[120px] rounded-xl bg-secondary/20 border-none p-4"
                      required
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Inventory & Variants Tab */}
              <TabsContent value="inventory" className="mt-0 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-primary">
                       <Package className="w-5 h-5" />
                       <h3 className="font-bold">Product Variants</h3>
                    </div>
                    <Button type="button" size="sm" variant="outline" onClick={addVariant} className="rounded-lg gap-2">
                       <Plus className="w-4 h-4" /> Add Variant
                    </Button>
                 </div>

                 <div className="space-y-4">
                    {variants.map((variant, index) => (
                       <div key={index} className="p-4 rounded-2xl border border-border bg-slate-50/50 relative group">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                             <div className="space-y-1.5">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Color</Label>
                                <div className="relative">
                                   <Palette className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                                   <Input 
                                      placeholder="Red, Blue..." 
                                      value={variant.color} 
                                      onChange={(e) => updateVariant(index, "color", e.target.value)}
                                      className="h-9 pl-7 text-xs rounded-lg"
                                   />
                                </div>
                             </div>
                             <div className="space-y-1.5">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Size</Label>
                                <div className="relative">
                                   <Layers className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                                   <Input 
                                      placeholder="XL, 42..." 
                                      value={variant.size} 
                                      onChange={(e) => updateVariant(index, "size", e.target.value)}
                                      className="h-9 pl-7 text-xs rounded-lg"
                                   />
                                </div>
                             </div>
                             <div className="space-y-1.5">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Stock</Label>
                                <Input 
                                   type="number"
                                   value={variant.stock} 
                                   onChange={(e) => updateVariant(index, "stock", parseInt(e.target.value))}
                                   className="h-9 text-xs rounded-lg"
                                   required
                                />
                             </div>
                             <div className="space-y-1.5">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Price Diff</Label>
                                <Input 
                                   type="number"
                                   value={variant.priceDiff} 
                                   onChange={(e) => updateVariant(index, "priceDiff", parseFloat(e.target.value))}
                                   className="h-9 text-xs rounded-lg"
                                />
                             </div>
                          </div>
                          {variants.length > 1 && (
                             <button 
                                type="button"
                                onClick={() => removeVariant(index)}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                             >
                                <Minus className="w-3 h-3" />
                             </button>
                          )}
                       </div>
                    ))}
                 </div>
                 
                 <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex gap-3 text-amber-800">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-xs leading-relaxed">
                       <strong>Pro Tip:</strong> Price Diff is added to the base product price. If base is $100 and diff is $10, this variant will cost $110. Leave as 0 for no price change.
                    </p>
                 </div>
              </TabsContent>

              {/* Media Gallery Tab */}
              <TabsContent value="media" className="mt-0 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                 <div className="flex items-center justify-between">
                    <h3 className="font-bold flex items-center gap-2">
                       <ImagePlus className="w-5 h-5 text-primary" />
                       Product Gallery
                    </h3>
                    <span className="text-xs text-muted-foreground font-medium">Max 5 images per color</span>
                 </div>

                 {uniqueColors.length > 0 ? (
                   /* Per-Color Image Sections */
                   <div className="space-y-6">
                     {uniqueColors.map((color) => {
                       const previews = colorPreviews[color] || [];
                       return (
                         <div key={color} className="p-4 rounded-2xl border border-border bg-slate-50/50">
                           <div className="flex items-center gap-2 mb-3">
                             <Palette className="w-4 h-4 text-primary" />
                             <h4 className="text-sm font-bold capitalize">{color}</h4>
                             <span className="text-[10px] text-muted-foreground ml-auto">{previews.length}/5 images</span>
                           </div>
                           <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                             {previews.map((preview, index) => (
                               <div key={index} className="relative aspect-square rounded-xl overflow-hidden border border-border group shadow-sm">
                                 <Image src={preview} alt={`${color} preview`} fill className="object-cover" />
                                 <button 
                                   type="button"
                                   onClick={() => removeColorImage(color, index)}
                                   className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/50 backdrop-blur-md text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                 >
                                   <X className="w-3 h-3" />
                                 </button>
                               </div>
                             ))}
                             {previews.length < 5 && (
                               <label className="aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer group">
                                 <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                   <Plus className="w-4 h-4" />
                                 </div>
                                 <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Upload</span>
                                 <input type="file" multiple className="hidden" accept="image/*" onChange={(e) => handleColorImageChange(color, e)} />
                               </label>
                             )}
                           </div>
                         </div>
                       );
                     })}
                   </div>
                 ) : (
                   /* General Upload (no colors defined) */
                   <div className="space-y-4">
                     <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex gap-3 text-amber-800">
                       <AlertCircle className="w-5 h-5 shrink-0" />
                       <p className="text-xs leading-relaxed">
                         <strong>Tip:</strong> Add colors to your variants in the &quot;Inventory &amp; Variants&quot; tab first, then come back here to upload images per color.
                       </p>
                     </div>
                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                       {(colorPreviews["__general__"] || []).map((preview, index) => (
                         <div key={index} className="relative aspect-square rounded-2xl overflow-hidden border border-border group shadow-sm">
                           <Image src={preview} alt="Preview" fill className="object-cover" />
                           <button 
                             type="button"
                             onClick={() => removeColorImage("__general__", index)}
                             className="absolute top-2 right-2 w-8 h-8 bg-black/50 backdrop-blur-md text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                           >
                             <X className="w-4 h-4" />
                           </button>
                         </div>
                       ))}
                       {(colorPreviews["__general__"]?.length || 0) < 5 && (
                         <label className="aspect-square rounded-2xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group">
                           <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                             <Plus className="w-5 h-5" />
                           </div>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Upload</span>
                           <input type="file" multiple className="hidden" accept="image/*" onChange={(e) => handleColorImageChange("__general__", e)} />
                         </label>
                       )}
                     </div>
                   </div>
                 )}
              </TabsContent>
            </ScrollArea>
          </Tabs>

          <DialogFooter className="p-8 pt-4 border-t bg-slate-50/50">
            <div className="flex gap-3 w-full">
               <Button type="button" variant="ghost" onClick={onClose} className="flex-1 rounded-xl h-14 font-bold text-muted-foreground">
                  Cancel
               </Button>
               <Button type="submit" disabled={isLoading} className="flex-[2] rounded-xl h-14 font-black text-lg bg-primary shadow-xl shadow-primary/20">
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Package className="w-5 h-5 mr-2" />}
                  {data ? "Update Product" : "Save Product"}
               </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
