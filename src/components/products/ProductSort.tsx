"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LayoutGrid, List, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ProductSortProps {
  totalItems: number;
  sortBy: string;
  onSortChange: (value: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
}

export function ProductSort({
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
}: ProductSortProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full bg-transparent">
      
      {/* Search Input */}
      <div className="relative flex-1 w-full min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input 
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 h-9 rounded-md border border-gray-200 bg-gray-50 focus:bg-white focus:ring-1 focus:ring-gray-300 transition-all text-sm"
        />
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        {/* View Mode Toggle */}
        <div className="hidden sm:flex items-center p-0.5 bg-gray-100 rounded-md border border-gray-200">
          <Button
            variant="ghost"
            size="icon"
            className={`h-7 w-7 rounded-[4px] transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => onViewModeChange('grid')}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={`h-7 w-7 rounded-[4px] transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => onViewModeChange('list')}
          >
            <List className="w-3.5 h-3.5" />
          </Button>
        </div>

        {/* Sort Select */}
        <Select value={sortBy} onValueChange={(val) => val && onSortChange(val)}>
          <SelectTrigger className="w-full sm:w-[160px] h-9 rounded-md border border-gray-200 bg-white hover:bg-gray-50 transition-all text-sm font-medium focus:ring-0 focus:ring-offset-0">
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent className="rounded-md border-gray-200 shadow-lg bg-white">
            <SelectItem value="newest" className="text-sm">Newest Arrival</SelectItem>
            <SelectItem value="price-low-high" className="text-sm">Price: Low to High</SelectItem>
            <SelectItem value="price-high-low" className="text-sm">Price: High to Low</SelectItem>
            <SelectItem value="rating" className="text-sm">Best Rating</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

