"use client";

import { useEffect, useRef } from "react";
import { useStore } from "@/store/useStore";
import { useShallow } from "zustand/shallow";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import ProductCard from "@/components/products/ProductCard"
import ProductPagination from "@/components/products/ProductPagination";

export default function ProductsPage() {


  const isInitialMount = useRef(true); // Flag to track the first render
  const router = useRouter()


  //  Grouped State 
  const {
    productSearch,
    productCategory,
    productSort,
    productPage,
    products,
    productCategories,
    loadingProducts,
    loadingCategories,
    productActionStatus,
    productActionMessage,
    clearStatus
  } = useStore(
    useShallow((s) => ({
      productSearch: s.productSearch,
      productCategory: s.productCategory,
      productSort: s.productSort,
      productPage: s.productPage,
      products: s.products,
      productCategories: s.productCategories,
      loadingProducts: s.loadingProducts,
      loadingCategories: s.loadingCategories,
      productActionStatus: s.productActionStatus,
      productActionMessage: s.productActionMessage,
      clearStatus: s.clearProductActionStatus
    }))
  );

  // Actions 
  const fetchProducts = useStore((s) => s.fetchProducts);
  const fetchCategories = useStore((s) => s.fetchCategories);
  const setProductSearch = useStore((s) => s.setProductSearch);
  const setProductCategory = useStore((s) => s.setProductCategory);
  const setProductSort = useStore((s) => s.setProductSort);

  // Initial load (Run once on mount)
  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [fetchProducts, fetchCategories])


  // Debounced Fetching
  useEffect(() => {
    // Skip the first run to prevent the double-fetch on mount
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    const timeoutId = setTimeout(() => {
      fetchProducts();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [productSearch, productCategory, productSort, productPage, fetchProducts]);

  // Toast
  useEffect(() => {
    if (!productActionStatus) return
    if (productActionStatus === "success") toast.success(productActionMessage)
    if (productActionStatus === "error") toast.error(productActionMessage)
    clearStatus()

  }, [productActionStatus, clearStatus, productActionMessage])

  return (
    <div className=" bg-[#001514] min-h-screen h-full px-12 w-full  mx-auto">
      <div className="flex py-4 w-full justify-between">
        <div>
          {/* Filters */}
          <input
            className="placeholder:text-sm focus:ring-1 ring-green-900 focus:outline-0"
            placeholder="Search for products"
            value={productSearch}
            onChange={(e) =>
              setProductSearch(e.target.value)}
          />
          <select
            className="text-sm cursor-pointer text-[#b4b7bc]"
            value={productCategory}
            onChange={(e) => setProductCategory(e.target.value)}
          >
            <option className="bg-[#001514]" value="">All</option>
            {loadingCategories ? "Loading categories" : productCategories.map((cat) =>
              <option
                className="bg-[#001514]"
                key={cat} value={cat}>{cat}</option>)}
          </select>

          <select
            className="text-sm cursor-pointer text-[#b4b7bc]"
            value={productSort}
            onChange={(e) => setProductSort(e.target.value)}
          >
            <option className="bg-[#001514]" value="">Default</option>
            <option className="bg-[#001514]" value="price_asc">Price Low to High</option>
            <option className="bg-[#001514]" value="price_desc">Price High to Low</option>
          </select>
        </div>

        <button className="cursor-pointer px-4 py-2 rounded bg-[#003d3a] text-sm" onClick={() => router.push("/products/create")}
        >Create product</button>
      </div>
      <h1 className="text-2xl ">Products</h1>

      {loadingProducts && <div className="text-4xl">Loading</div>}
      {/* Product list  */}
      <div className="grid gap-6 p-6 
                    grid-cols-1 
                    sm:grid-cols-2 
                    md:grid-cols-3 
                    lg:grid-cols-4">
        {!loadingProducts && products.map((product) => (
          <ProductCard key={product.id} name={product.name} category={product.category} price={product.price} id={product.id} />
        ))}
      </div>
      <ProductPagination />

    </div>
  );
}
