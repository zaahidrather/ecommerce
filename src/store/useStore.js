import { api } from "@/lib/api";
import { create } from "zustand";

export const useStore = create((set, get) => ({
  // Data
  products: [],
  allProducts: [],           // full dataset (for charts)
  orders: [],
  allOrders: [],             // full dataset (for charts)
  users: [],
  productCategories: [],
  selectedProduct: null,
  open: false,


  // Product query params
  productSearch: "",
  productCategory: "",
  productSort: "", // "price_asc", "price_desc"
  productPage: 1,
  productLimit: 8,
  productTotal: 0,

  // Order params
  orderStatus: "",
  orderPage: 1,
  orderLimit: 10,

  loadingProducts: false,
  loadingSelectedProduct: false,
  loadingOrders: false,
  loadingCategories: false,
  productActionStatus: null,
  productActionMessage: "",

  // Setters
  setOpen: () =>
    set((state) => ({ open: !state.open })),

  setProductSearch: (value) =>
    set({
      productSearch: value,
      productPage: 1, // reset to page 1 on new search
    }),

  setProductCategory: (value) =>
    set({
      productCategory: value,
      productPage: 1, // reset pagination when filter changes
    }),

  setProductSort: (value) =>
    set({
      productSort: value,
      productPage: 1, // sorting always starts from page 1
    }),

  setProductPage: (page) =>
    set({
      productPage: page, // pagination control
    }),

  // ------------------------ ACTIONS -------------------------

  // ------- Products -------
  // Product categories
  fetchCategories: async () => {
    set({ loadingCategories: true })
    const params = {
      _page: 1,
      _limit: 1000
    }

    const res = await api.get('/products', {params})
    const uniqueCategories = [...new Set(res.data.map((r) => r.category))]
    set({
      loadingCategories: false,
      productCategories: uniqueCategories
    })
  },

  // Create
  addProduct: async (product) => {
    try {
      set({
        productActionStatus: "pending",
      })

      await api.post("/products", product)

      set({
        productActionStatus: "success",
        productActionMessage: "Product added successfully!"
      })
      await get().fetchProducts();
      await get().fetchAllProducts();
      return { success: true }

    } catch (error) {
      set({
        productActionStatus: "error",
        productActionMessage: "Failed to add product"
      })
    }
  },

  clearProductActionStatus: () =>
    set({ productActionStatus: null, productActionMessage: "" }),

  // Read
  fetchProducts: async () => {
    // console.log('fetch products run');
    // console.log("count", get().productTotal);
    const {
      productSearch,
      productCategory,
      productSort,
      productPage,
      productLimit,
    } = get();

    set({ loadingProducts: true });

    // Create query params for json-server
    let params = {
      _page: productPage,
      _limit: productLimit,
    };

    if (productSearch) params.q = productSearch;
    if (productCategory) params.category = productCategory;

    if (productSort === "price_asc") {
      params._sort = "price";
      params._order = "asc";
    }

    if (productSort === "price_desc") {
      params._sort = "price";
      params._order = "desc";
    }

    const res = await api.get("/products", { params });

    set({
      products: res.data,
      productTotal: Number(res.headers["x-total-count"]),
      loadingProducts: false,
    });
  },

  fetchAllProducts: async () => {
    const res = await api.get("/products")
    set({ allProducts: res.data })
  },

  fetchProductById: async (id) => {
    set({ loadingSelectedProduct: true })
    const res = await api.get(`/products/${id}`)

    set({
      selectedProduct: res.data,
      loadingSelectedProduct: false
    })

    return { "success": true }
  },

  // Update
  updateProduct: async (id, updated) => {
    try {
      set({
        productActionStatus: "pending",
      })

      await api.put(`/products/${id}`, updated)
      set({
        productActionStatus: "success",
        productActionMessage: "Product updated successfully!"
      })
      get().clearSelectedProduct()
      await get().fetchProducts();
      await get().fetchAllProducts();
      return { success: true }

    } catch (error) {
      set({
        productActionStatus: "error",
        productActionMessage: "Failed to update product"
      })
    }
  },
  clearSelectedProduct: () => set({ selectedProduct: null }),

  // Delete
  deleteProduct: async (id) => {
    try {
      set({
        productActionStatus: "pending",
      })
      await api.delete(`/products/${id}`)
      set({
        productActionStatus: "success",
        productActionMessage: "Product deleted successfully!"
      })
      await get().fetchProducts();
      await get().fetchAllProducts();
      await get().fetchAllProducts();

    } catch (error) {
      set({
        productActionStatus: "error",
        productActionMessage: "Failed to delete product"
      })
    }

  },

  // ------- Orders -------
  // Read
  fetchOrders: async () => {
    const { orderStatus, orderPage, orderLimit } = get()

    set({ loadingOrders: true })

    let params = {
      _page: orderPage,
      _limit: orderLimit
    }

    if (orderStatus) params.status = orderStatus

    const res = await api.get("/orders", { params })
    // console.log("orders", res.data);
    set({
      orders: res.data,
      totalOrders: Number(res.headers["x-total-count"]),
      loadingOrders: false
    })
  },

  fetchAllOrders: async () => {
    const res = await api.get("/orders")
    set({ allOrders: res.data })
  },

  // Update
  updateOrderStatus: async (id, status) => {
    await api.patch(`/orders/${id}`, { status })
    get().fetchOrders()
  },

  setOrderPage: (page) => set({ orderPage: page }),

}));
