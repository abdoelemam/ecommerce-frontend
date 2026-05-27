"use client";

import { useMemo } from "react";
import { Product } from "@/types/product";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/i18n/LocaleProvider";

interface FilterSidebarProps {
  products: Product[];
  allCategories?: any[];
  selectedCategories: string[];
  selectedBrands: string[];
  priceRange: [number, number];
  onCategoryChange: (categoryId: string) => void;
  onBrandChange: (brandId: string) => void;
  onPriceChange: (range: number[]) => void;
  onClearAll: () => void;
}

export function FilterSidebar({
  products,
  allCategories,
  selectedCategories,
  selectedBrands,
  priceRange,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onClearAll,
}: FilterSidebarProps) {
  const { t } = useTranslation();
  const { categories, brands, maxProductPrice } = useMemo(() => {
    const categoriesMap = new Map<string, { id: string; name: string }>();
    const brandsMap = new Map<string, { id: string; name: string }>();
    let maxPrice = 0;

    products.forEach((p) => {
      const cat = p.categoryId;
      if (typeof cat === "object" && (cat as any)._id) {
        categoriesMap.set((cat as any)._id, { id: (cat as any)._id, name: (cat as any).name });
      } else if (typeof cat === "string") {
        categoriesMap.set(cat, { id: cat, name: "Other" });
      }

      const brand = p.brandId;
      if (brand && typeof brand === "object" && (brand as any)._id) {
        brandsMap.set((brand as any)._id, { id: (brand as any)._id, name: (brand as any).name });
      } else if (brand && typeof brand === "string") {
        brandsMap.set(brand, { id: brand, name: "Generic" });
      }

      if (p.finalPrice > maxPrice) maxPrice = p.finalPrice;
    });

    return {
      categories: Array.from(categoriesMap.values()),
      brands: Array.from(brandsMap.values()),
      maxProductPrice: Math.ceil(maxPrice) || 1000,
    };
  }, [products]);

  return (
    <div className="space-y-6 h-full">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900">{t('filter.filters')}</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onClearAll}
          className="h-6 px-2 text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50"
        >
          {t('filter.clearAll')}
        </Button>
      </div>

      <Separator className="bg-gray-100" />

      {/* Categories Filter */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-gray-900">{t('filter.category')}</h4>
        <div className="space-y-1 max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
          {allCategories && allCategories.length > 0 ? (
            allCategories
              .filter(cat => !cat.parentId)
              .map(rootCat => (
                <CategoryNode 
                  key={rootCat._id}
                  cat={rootCat}
                  allCats={allCategories}
                  selectedCats={selectedCategories}
                  onChange={onCategoryChange}
                />
              ))
          ) : (
            categories.map((cat) => (
              <div key={cat.id} className="flex items-center space-x-3 group py-1.5">
                <Checkbox 
                  id={`cat-${cat.id}`} 
                  checked={selectedCategories.includes(cat.id)}
                  onCheckedChange={() => onCategoryChange(cat.id)}
                  className="rounded-[4px] border-gray-300 w-4 h-4 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                />
                <Label 
                  htmlFor={`cat-${cat.id}`}
                  className="text-sm text-gray-700 cursor-pointer group-hover:text-gray-900 transition-colors flex-1"
                >
                  {cat.name}
                </Label>
              </div>
            ))
          )}
          {(!allCategories || allCategories.length === 0) && categories.length === 0 && (
            <p className="text-xs text-gray-400 italic">{t('filter.noCategories')}</p>
          )}
        </div>
      </div>

      <Separator className="bg-gray-100" />

      {/* Brands Filter */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-gray-900">{t('filter.brand')}</h4>
        <div className="space-y-2.5 max-h-[240px] overflow-y-auto pr-2 no-scrollbar">
          {brands.map((brand) => (
            <div key={brand.id} className="flex items-center space-x-3 group">
              <Checkbox 
                id={`brand-${brand.id}`} 
                checked={selectedBrands.includes(brand.id)}
                onCheckedChange={() => onBrandChange(brand.id)}
                className="rounded-[4px] border-gray-300 w-4 h-4 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
              />
              <Label 
                htmlFor={`brand-${brand.id}`}
                className="text-sm text-gray-700 cursor-pointer group-hover:text-gray-900 transition-colors flex-1"
              >
                {brand.name}
              </Label>
            </div>
          ))}
           {brands.length === 0 && <p className="text-xs text-gray-400 italic">{t('filter.noBrands')}</p>}
        </div>
      </div>

      <Separator className="bg-gray-100" />

      {/* Price Range Filter */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-gray-900">{t('filter.priceRange')}</h4>
        </div>
        <Slider
          defaultValue={[0, maxProductPrice]}
          max={maxProductPrice}
          step={10}
          value={[priceRange[0], priceRange[1]]}
          onValueChange={(val: any) => onPriceChange(val)}
          className="py-2"
        />
        <div className="flex justify-between items-center text-xs text-gray-600">
          <div className="bg-gray-50 border border-gray-200 px-2 py-1 rounded">
            {priceRange[0]}
          </div>
          <span className="text-gray-400">-</span>
          <div className="bg-gray-50 border border-gray-200 px-2 py-1 rounded">
            {priceRange[1]}
          </div>
        </div>
      </div>

    </div>
  );
}

function CategoryNode({ cat, allCats, selectedCats, onChange, level = 0 }: any) {
  // Check if any descendant is selected to auto-expand
  const checkHasSelectedDescendant = (category: any): boolean => {
    const children = allCats.filter((c: any) => {
      const pId = typeof c.parentId === 'object' ? c.parentId?._id : c.parentId;
      return pId === category._id;
    });
    for (const child of children) {
      if (selectedCats.includes(child._id) || checkHasSelectedDescendant(child)) {
        return true;
      }
    }
    return false;
  };

  const hasSelectedDescendant = checkHasSelectedDescendant(cat);
  const [isOpen, setIsOpen] = useState(hasSelectedDescendant || selectedCats.includes(cat._id));

  const children = allCats.filter((c: any) => {
    const pId = typeof c.parentId === 'object' ? c.parentId?._id : c.parentId;
    return pId === cat._id;
  });

  const hasChildren = children.length > 0;
  const isSelected = selectedCats.includes(cat._id);

  return (
    <div className="flex flex-col">
      <div className={`flex items-center justify-between py-1.5 group`}>
        <div className="flex items-center space-x-3" style={{ paddingInlineStart: `${level * 16}px` }}>
          <Checkbox 
            id={`cat-${cat._id}`} 
            checked={isSelected}
            onCheckedChange={() => onChange(cat._id)}
            className="rounded-[4px] border-gray-300 w-4 h-4 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
          />
          <Label 
            htmlFor={`cat-${cat._id}`}
            className={`text-[13px] cursor-pointer transition-colors line-clamp-1 ${
              isSelected ? 'text-blue-600 font-bold' : 
              level === 0 ? 'font-bold text-gray-800 hover:text-blue-600' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {cat.name}
          </Label>
        </div>
        {hasChildren && (
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`p-1 hover:bg-gray-100 rounded transition-colors ${isOpen ? 'text-gray-900' : 'text-gray-400'}`}
          >
            {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
      {hasChildren && isOpen && (
        <div className="mt-0.5 flex flex-col relative before:absolute before:left-[7px] before:top-0 before:bottom-0 before:w-[1px] before:bg-gray-200">
          {children.map((child: any) => (
            <CategoryNode 
              key={child._id} 
              cat={child} 
              allCats={allCats} 
              selectedCats={selectedCats} 
              onChange={onChange} 
              level={level + 1} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

