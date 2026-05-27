"use client";

import { useState } from "react";
import { useCategories } from "@/hooks/queries/useCategories";
import { useAdminCategoryMutations } from "@/hooks/queries/useAdminTaxonomy";
import { TaxonomyModal } from "@/components/admin/TaxonomyModal";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Search, 
  Layers,
  ChevronRight,
  ChevronDown
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Category } from "@/types/category";

export default function AdminCategoriesPage() {
  const { data: categories, isLoading } = useCategories();
  const { createCategory, updateCategory, deleteCategory } = useAdminCategoryMutations();

  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Filter categories
  const filteredCategories = categories?.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setModalOpen(true);
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setModalOpen(true);
  };

  const handleSubmit = (formData: FormData) => {
    if (editingCategory) {
      updateCategory.mutate(
        { id: editingCategory._id, formData },
        { onSuccess: () => setModalOpen(false) }
      );
    } else {
      createCategory.mutate(formData, { onSuccess: () => setModalOpen(false) });
    }
  };

  const confirmDelete = () => {
    if (deletingId) {
      deleteCategory.mutate(deletingId, { onSuccess: () => setDeletingId(null) });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <Badge variant="outline" className="mb-2 border-primary/20 text-primary bg-primary/5 uppercase tracking-widest text-[10px] font-black">
              Manage Categories
           </Badge>
           <h1 className="text-4xl font-black tracking-tighter text-foreground italic uppercase">Categories</h1>
           <p className="text-muted-foreground mt-1">Manage your store categories and navigation structure.</p>
        </div>
        
        <Button onClick={handleOpenAdd} className="rounded-2xl h-14 px-8 font-black text-lg shadow-xl shadow-primary/20 bg-primary hover:scale-105 transition-transform">
          <Plus className="w-5 h-5 mr-3" />
          Add Category
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-border/50 shadow-sm">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search categories..." 
            className="pl-11 h-12 bg-secondary/20 border-none rounded-2xl focus-visible:ring-primary font-bold"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-border/60 shadow-xl overflow-hidden">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-border">
              <tr>
                <th className="px-8 py-5">Category Name</th>
                <th className="px-8 py-5">Slug</th>
                <th className="px-8 py-5">Level</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center justify-center gap-4">
                       <Layers className="w-12 h-12 text-primary/20 animate-spin" />
                       <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">Loading Categories...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                       <p className="text-xl font-bold italic">No categories found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredCategories.map(cat => (
                  <tr key={cat._id} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-secondary/50 flex items-center justify-center overflow-hidden border border-border/40 group-hover:scale-105 transition-transform duration-500 shadow-sm relative">
                          {cat.image?.secure_url ? (
                            <Image src={cat.image.secure_url} alt={cat.name} fill className="object-cover" />
                          ) : (
                            <Layers className="w-6 h-6 text-muted-foreground" />
                          )}
                        </div>
                        <div>
                          <p className="font-black text-foreground text-lg tracking-tight leading-tight">{cat.name}</p>
                          <p className="text-xs text-muted-foreground font-bold mt-1 uppercase tracking-widest">ID: {cat._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                       <code className="text-xs font-black bg-slate-100 px-2 py-1 rounded text-primary">/{cat.slug}</code>
                    </td>
                    <td className="px-8 py-6">
                       {cat.parentId ? (
                         <Badge variant="outline" className="rounded-lg bg-blue-50 text-blue-700 border-blue-100 font-black uppercase text-[9px] tracking-widest">
                           Sub-Category
                         </Badge>
                       ) : (
                         <Badge variant="outline" className="rounded-lg bg-emerald-50 text-emerald-700 border-emerald-100 font-black uppercase text-[9px] tracking-widest">
                           Root Category
                         </Badge>
                       )}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleEdit(cat)}
                          className="h-10 w-10 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => setDeletingId(cat._id)}
                          className="h-10 w-10 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <TaxonomyModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        type="category"
        data={editingCategory}
        categories={categories}
        isLoading={createCategory.isPending || updateCategory.isPending}
      />

      <AlertDialog open={!!deletingId} onOpenChange={() => setDeletingId(null)}>
        <AlertDialogContent className="rounded-[2rem]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black">Delete Category?</AlertDialogTitle>
            <AlertDialogDescription className="font-bold">
              This action will permanently delete the category. Any products under this category may be affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6">
            <AlertDialogCancel className="rounded-2xl h-12 font-bold">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="rounded-2xl h-12 font-black bg-rose-500 hover:bg-rose-600"
            >
              {deleteCategory.isPending ? "Deleting..." : "Delete Category"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

