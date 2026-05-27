"use client";

import { useState } from "react";
import { useProducts } from "@/hooks/queries/useProducts";
import { useAdminProductMutations } from "@/hooks/queries/useAdminProducts";
import { useCategories } from "@/hooks/queries/useCategories";
import { useBrands } from "@/hooks/queries/useBrands";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Search, 
  Package, 
  Filter,
  MoreVertical,
  ChevronRight,
  TrendingDown,
  AlertTriangle,
  ExternalLink
} from "lucide-react";
import { Input } from "@/components/ui/input";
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
import { Product } from "@/types/product";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function AdminProductsPage() {
  const { data: products, isLoading } = useProducts();
  const { data: categories = [] } = useCategories();
  const { data: brands = [] } = useBrands();
  const { createProduct, updateProduct, deleteProduct } = useAdminProductMutations();

  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Filter products
  const filteredProducts = (products as Product[])?.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSubmit = (formData: FormData) => {
    if (editingProduct) {
      updateProduct.mutate(
        { id: editingProduct._id, formData },
        { onSuccess: () => setModalOpen(false) }
      );
    } else {
      createProduct.mutate(formData, { onSuccess: () => setModalOpen(false) });
    }
  };

  const confirmDelete = () => {
    if (deletingId) {
      deleteProduct.mutate(deletingId, { onSuccess: () => setDeletingId(null) });
    }
  };

  const calculateStock = (product: Product) => {
    return product.variants?.reduce((sum, v) => sum + v.stock, 0) || 0;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-foreground uppercase italic">Product Catalog</h1>
          <p className="text-muted-foreground mt-1">Manage your active inventory and product presentations.</p>
        </div>
        
        <Button onClick={handleOpenAdd} className="rounded-2xl h-14 px-8 font-black text-lg shadow-xl shadow-primary/20 bg-primary hover:scale-105 transition-transform">
          <Plus className="w-5 h-5 mr-3" />
          Add Product
        </Button>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
         <div className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total Items</p>
            <p className="text-3xl font-black">{filteredProducts.length}</p>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Out of Stock</p>
            <p className="text-3xl font-black text-rose-500">{filteredProducts.filter(p => calculateStock(p) === 0).length}</p>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">On Sale</p>
            <p className="text-3xl font-black text-emerald-500">{filteredProducts.filter(p => p.discount > 0).length}</p>
         </div>
         <div className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Avg Price</p>
            <p className="text-3xl font-black">${(filteredProducts.reduce((sum, p) => sum + p.price, 0) / (filteredProducts.length || 1)).toFixed(0)}</p>
         </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-border/50">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search catalog by name or description..." 
            className="pl-11 h-12 bg-secondary/20 border-none rounded-2xl focus-visible:ring-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
           <Button variant="ghost" className="rounded-xl gap-2 font-bold h-12 border border-border/50 flex-1 sm:flex-initial">
              <Filter className="w-4 h-4" /> Filter
           </Button>
           <Button variant="ghost" className="rounded-xl gap-2 font-bold h-12 border border-border/50 flex-1 sm:flex-initial">
              Sort: Newest
           </Button>
        </div>
      </div>

      {/* Product List */}
      <div className="bg-white rounded-[2rem] border border-border/60 shadow-xl overflow-hidden">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-border">
              <tr>
                <th className="px-8 py-5">Product Details</th>
                <th className="px-8 py-5">Category & Brand</th>
                <th className="px-8 py-5">Price & Economics</th>
                <th className="px-8 py-5">Inventory Status</th>
                <th className="px-8 py-5 text-right">Menu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center justify-center gap-4">
                       <Package className="w-12 h-12 text-primary/20 animate-bounce" />
                       <p className="font-bold text-slate-400 uppercase tracking-widest">Loading Products...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                       <p className="text-xl font-bold">No products found</p>
                       <p className="text-muted-foreground">Try adjusting your filters or add a new product.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredProducts.map(product => {
                  const stock = calculateStock(product);
                  const isLowStock = stock < 10 && stock > 0;
                  const isOutOfStock = stock === 0;

                  return (
                    <tr key={product._id} className="hover:bg-slate-50/30 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-secondary/50 overflow-hidden relative border border-border/40 group-hover:scale-105 transition-transform duration-500 shadow-sm">
                            {product.images?.length > 0 ? (
                              <Image src={product.images[0].secure_url} alt={product.name} fill className="object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-secondary">
                                 <Package className="w-6 h-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-black text-foreground text-lg tracking-tight truncate leading-tight">{product.name}</p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1 font-medium truncate max-w-[200px]">
                               /{product.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-8 py-6">
                        <div className="flex flex-col gap-1.5">
                           <Badge variant="outline" className="w-fit rounded-lg bg-primary/5 text-primary border-primary/20 font-bold uppercase tracking-wider text-[10px] px-2 py-0.5">
                              {typeof product.categoryId === 'object' ? (product.categoryId as any).name : categories.find(c => c._id === product.categoryId)?.name || 'Uncategorized'}
                           </Badge>
                           <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                              {product.brandId ? (typeof product.brandId === 'object' ? (product.brandId as any).name : brands.find(b => b._id === product.brandId)?.name || 'Generic Brand') : 'Generic Brand'}
                           </span>
                        </div>
                      </td>

                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                           <span className="text-lg font-black tracking-tighter text-foreground">${product.price.toFixed(2)}</span>
                           {product.discount > 0 && (
                             <div className="flex items-center gap-1.5 text-emerald-500 font-bold text-xs mt-0.5">
                               <TrendingDown className="w-3 h-3" /> {product.discount}% Discount Active
                             </div>
                           )}
                        </div>
                      </td>

                      <td className="px-8 py-6">
                        <div className="flex flex-col gap-1.5">
                           <div className="flex items-center gap-2">
                              <div className={`h-2.5 w-2.5 rounded-full ${isOutOfStock ? 'bg-rose-500' : isLowStock ? 'bg-amber-500' : 'bg-emerald-500'} animate-pulse`} />
                              <span className="font-black text-base">{stock} units</span>
                           </div>
                           {isOutOfStock ? (
                             <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" /> Out of Stock
                             </span>
                           ) : isLowStock ? (
                             <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Running Low</span>
                           ) : (
                             <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">In Stock</span>
                           )}
                        </div>
                      </td>

                      <td className="px-8 py-6 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger 
                             className={cn(
                                buttonVariants({ variant: "ghost", size: "icon" }),
                                "h-10 w-10 hover:bg-secondary rounded-xl transition-colors outline-none"
                             )}
                          >
                            <MoreVertical className="w-5 h-5" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2 shadow-2xl border-border/50">
                            <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400 p-2">Operations</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleEdit(product)} className="rounded-xl cursor-pointer p-2.5 gap-2 font-bold">
                              <Pencil className="w-4 h-4" /> Edit Product
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="rounded-xl cursor-pointer p-2.5 gap-2 font-bold">
                               <Link href={`/products/${product._id}`} target="_blank">
                                  <ExternalLink className="w-4 h-4" /> View in Store
                               </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="mx-1" />
                            <DropdownMenuItem 
                              onClick={() => setDeletingId(product._id)}
                              className="rounded-xl cursor-pointer p-2.5 gap-2 font-bold text-rose-500 hover:text-rose-500 hover:bg-rose-50/50"
                            >
                              <Trash2 className="w-4 h-4" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductFormModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        data={editingProduct}
        categories={categories as any}
        brands={brands as any}
        isLoading={createProduct.isPending || updateProduct.isPending}
      />

      <AlertDialog open={!!deletingId} onOpenChange={() => setDeletingId(null)}>
        <AlertDialogContent className="rounded-[2rem] border-none shadow-2xl p-8">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black tracking-tighter">Are you absolutely certain?</AlertDialogTitle>
            <AlertDialogDescription className="text-base font-medium">
              This action will permanently remove <span className="text-foreground font-black">this product</span> from the marketplace inventory. All images and variants will be wiped from our secure cloud.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-8 gap-3">
            <AlertDialogCancel className="h-14 rounded-2xl font-bold flex-1">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="h-14 rounded-2xl font-black bg-rose-500 hover:bg-rose-600 flex-1 shadow-lg shadow-rose-200"
            >
              {deleteProduct.isPending ? "Deleting..." : "Yes, Delete Product"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
