"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Search, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { products } from "@/lib/products";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = new Set<string>();
    products.forEach((product) => {
      if (product.category) {
        unique.add(product.category);
      }
    });
    return ["All", ...Array.from(unique)];
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        (product.brand?.toLowerCase().includes(query) ?? false) ||
        product.altName.some((alt) => alt.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, selectedCategory]);

  const totalStock = useMemo(
    () => filteredProducts.reduce((sum, product) => sum + product.stock, 0),
    [filteredProducts],
  );

  return (
    <section className="flex w-full min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Products
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage salon inventory, pricing, SKUs, and product status.
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name, SKU, or brand..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            type="button"
            size="sm"
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      <Card className="w-full min-w-0 overflow-hidden py-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Brand</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead className="text-right">Rating</TableHead>
              <TableHead className="pr-4 text-right">Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="h-24 text-center text-muted-foreground"
                >
                  No products matched your search or category filter.
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => {
                const primaryImage = product.media.find(
                  (item) => item.type === "IMAGE",
                );

                return (
                  <TableRow key={product.Id}>
                    <TableCell className="pl-4">
                      <div className="flex min-w-[220px] items-center gap-3">
                        {primaryImage ? (
                          <Image
                            src={primaryImage.url}
                            alt={product.name}
                            width={40}
                            height={40}
                            className="size-10 shrink-0 rounded-md border bg-muted object-cover"
                          />
                        ) : (
                          <div className="size-10 shrink-0 rounded-md border bg-muted" />
                        )}
                        <div className="min-w-0">
                          <div className="truncate font-medium">
                            {product.name}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {product.altName.length > 0
                              ? product.altName.join(", ")
                              : product.description}
                          </div>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {product.sku}
                    </TableCell>

                    <TableCell>{product.brand ?? "—"}</TableCell>

                    <TableCell>{product.category ?? "—"}</TableCell>

                    <TableCell className="text-right">
                      <div className="flex items-baseline justify-end gap-1.5">
                        <span className="font-medium">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.compareAtPrice &&
                        product.compareAtPrice > product.price ? (
                          <span className="text-xs text-muted-foreground line-through">
                            ${product.compareAtPrice.toFixed(2)}
                          </span>
                        ) : null}
                      </div>
                    </TableCell>

                    <TableCell className="text-right">
                      <span
                        className={
                          product.stock > 0
                            ? "text-foreground"
                            : "font-medium text-destructive"
                        }
                      >
                        {product.stock}
                      </span>
                    </TableCell>

                    <TableCell className="text-right">
                      {product.rating !== null ? (
                        <span className="inline-flex items-center justify-end gap-1">
                          <Star className="size-3.5 fill-amber-400 text-amber-400" />
                          {product.rating.toFixed(1)}
                        </span>
                      ) : (
                        "—"
                      )}
                    </TableCell>

                    <TableCell className="pr-4 text-right">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          product.productStatus === "ACTIVE"
                            ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                            : "bg-zinc-500/15 text-zinc-700 dark:bg-zinc-500/25 dark:text-zinc-300"
                        }`}
                      >
                        {product.productStatus}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>

          <TableFooter>
            <TableRow>
              <TableCell colSpan={5} className="pl-4">
                Total ({filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "product" : "products"})
              </TableCell>
              <TableCell className="text-right">{totalStock}</TableCell>
              <TableCell colSpan={2} className="pr-4" />
            </TableRow>
          </TableFooter>
        </Table>
      </Card>
    </section>
  );
}
