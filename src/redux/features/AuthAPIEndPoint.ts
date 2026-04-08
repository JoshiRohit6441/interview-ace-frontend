import { catalogueSlice } from "../services/commonApiSlice";

const authAPI = catalogueSlice.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (data) => ({
        url: "/login",
        method: "POST",
        body: data,
      }),
    }),
    getProfile: builder.query({
      query: () => `/profile`,
    }),
    getDashboardData: builder.query({
      query: ({page, limit}) => `/dashboard?page=${page}&limit=${limit}`,
    }),
  }),
});

export const { useLoginUserMutation, useGetProfileQuery, useGetDashboardDataQuery } = authAPI;
