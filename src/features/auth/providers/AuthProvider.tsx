import { useEffect, useState } from "react";
import type { PropsWithChildren } from "react";

import { useAppDispatch } from "../../../app/store";

import {
  initializeKeycloak,
  getAccessToken,
  getParsedToken,
} from "../keycloak/keycloakService";

import { mapTokenToUser } from "../keycloak/keycloakMapper";

import {
  clearAuthenticatedUser,
  setAuthenticatedUser,
  setAuthenticationError,
  setAuthenticationLoading,
} from "../store/authSlice";

export function AuthProvider({ children }: PropsWithChildren) {
  const dispatch = useAppDispatch();

  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const bootstrapAuthentication = async () => {
      try {
        dispatch(setAuthenticationLoading(true));

        const authenticated = await initializeKeycloak();

        if (!authenticated) {
          dispatch(clearAuthenticatedUser());

          return;
        }

        const accessToken = getAccessToken();

        const parsedToken = getParsedToken();

        if (!accessToken || !parsedToken) {
          dispatch(clearAuthenticatedUser());

          return;
        }

        const user = mapTokenToUser(parsedToken);

        dispatch(
          setAuthenticatedUser({
            user,
            accessToken,
          }),
        );
      } catch (error) {
        console.error(error);

        dispatch(
          setAuthenticationError("Authentication initialization failed."),
        );
      } finally {
        dispatch(setAuthenticationLoading(false));

        setIsInitialized(true);
      }
    };

    void bootstrapAuthentication();
  }, [dispatch]);

  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}
