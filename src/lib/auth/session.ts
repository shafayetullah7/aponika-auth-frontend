import { action, createAsync, query, redirect } from "@solidjs/router";
import { ApiError } from "~/lib/api/types";
import { authApi } from "~/lib/api/auth.api";

export const getSession = query(async () => {
  "use server";
  try {
    return await authApi.checkAuth();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}, "user-session");

export const logoutAction = action(async () => {
  "use server";
  try {
    await authApi.logout();
  } catch (error: unknown) {
    // Do not signal a successful logout when the backend could not revoke it.
    if (!(error instanceof ApiError && error.status === 401)) throw error;
  }

  throw redirect("/login", {
    revalidate: "user-session",
  });
}, "user-logout");

export const useSession = () => createAsync(() => getSession());
