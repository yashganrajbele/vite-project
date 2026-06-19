import type { KeycloakJwtPayload } from "../types/auth.types";
import keycloak from "./keycloak";

export async function initializeKeycloak(): Promise<boolean> {
  const authenticated = await keycloak.init({
    onLoad: "login-required",
    pkceMethod: "S256",
  });

  if (authenticated) {
    keycloak.onTokenExpired = async () => {
      try {
        await keycloak.updateToken(30);
      } catch (error) {
        console.error("Failed to refresh access token.", error);

        await keycloak.logout();
      }
    };
  }

  return authenticated;
}

export function login() {
  return keycloak.login();
}

export function logout() {
  return keycloak.logout();
}

export function getAccessToken(): string | null {
  return keycloak.token ?? null;
}

export function getParsedToken(): KeycloakJwtPayload | undefined {
  return keycloak.tokenParsed as KeycloakJwtPayload | undefined;
}

export default keycloak;
