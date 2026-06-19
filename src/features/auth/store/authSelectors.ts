import type { RootState } from "../../../app/store";

export const selectCurrentUser = (state: RootState) => state.auth.user;

export const selectAccessToken = (state: RootState) => state.auth.accessToken;

export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;

export const selectAuthenticationLoading = (state: RootState) =>
  state.auth.isLoading;

export const selectAuthenticationError = (state: RootState) => state.auth.error;
