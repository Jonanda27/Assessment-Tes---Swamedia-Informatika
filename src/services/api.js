import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Base API configuration (tanpa endpoint spesifik)
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  tagTypes: ['Product'],
  endpoints: () => ({}),
});
