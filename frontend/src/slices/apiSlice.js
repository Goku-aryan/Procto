import { fetchBaseQuery, createApi } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({ baseUrl: '' });

export const apiSlice = createApi({
  baseQuery,
  tagTypes: ['User', 'Exam', 'Questions', 'CheatingLogs'],
  // it like a prent to other api
  // it a build in builder
  endpoints: (builder) => ({}),
});
