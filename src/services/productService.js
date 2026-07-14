import { apiSlice } from './api';

export const productApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params) => {
        if (params?.category) return `/products/category/${params.category}`;
        if (params?.search) return `/products/search?q=${params.search}`;
        return '/products';
      },
      providesTags: (result) =>
        result && result.products
          ? [
              ...result.products.map(({ id }) => ({ type: 'Product', id })),
              { type: 'Product', id: 'LIST' },
            ]
          : [{ type: 'Product', id: 'LIST' }],
    }),
    getProduct: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: 'Product', id }],
    }),
    addProduct: builder.mutation({
      query: (newProduct) => ({
        url: '/products/add',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: newProduct,
      }),
      // Mengupdate cache secara manual karena dummyjson tidak benar-benar menyimpan data
      async onQueryStarted(newProduct, { dispatch, getState, queryFulfilled }) {
        try {
          const { data: createdProduct } = await queryFulfilled;
          const state = getState();
          const params = { search: state.user.searchQuery, category: state.user.selectedCategory };
          dispatch(
            productApi.util.updateQueryData('getProducts', params, (draft) => {
              if (draft && draft.products) {
                // Taruh produk baru di paling atas
                draft.products.unshift(createdProduct);
              }
            })
          );
        } catch (error) {
          console.error("Gagal update cache (Add)", error);
        }
      },
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: patch,
      }),
      async onQueryStarted({ id }, { dispatch, getState, queryFulfilled }) {
        try {
          const { data: updatedProduct } = await queryFulfilled;
          const state = getState();
          const params = { search: state.user.searchQuery, category: state.user.selectedCategory };
          // Update list cache
          dispatch(
            productApi.util.updateQueryData('getProducts', params, (draft) => {
              if (draft && draft.products) {
                const index = draft.products.findIndex((p) => p.id === Number(id) || p.id === String(id));
                if (index !== -1) {
                  draft.products[index] = { ...draft.products[index], ...updatedProduct };
                }
              }
            })
          );
          // Update detail cache
          dispatch(
            productApi.util.updateQueryData('getProduct', id, (draft) => {
              if(draft) Object.assign(draft, updatedProduct);
            })
          );
        } catch (error) {
          console.error("Gagal update cache (Update)", error);
        }
      },
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      // Menggunakan pendekatan Optimistic Update untuk penghapusan
      async onQueryStarted(id, { dispatch, getState, queryFulfilled }) {
        const state = getState();
        const params = { search: state.user.searchQuery, category: state.user.selectedCategory };
        const patchResult = dispatch(
          productApi.util.updateQueryData('getProducts', params, (draft) => {
            if (draft && draft.products) {
              const index = draft.products.findIndex((p) => p.id === Number(id) || p.id === String(id));
              if (index !== -1) {
                draft.products.splice(index, 1);
              }
            }
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo(); // kembalikan jika API gagal
        }
      },
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
