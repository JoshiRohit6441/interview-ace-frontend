import React from "react";
import { useGetProfileQuery } from "../redux/features/AuthAPIEndPoint";

export function loginProfileData() {
  const { data, isLoading } = useGetProfileQuery({});

  const profileData = data?.data || {};

  return {
    profileData,
    isLoading,
  };
}
