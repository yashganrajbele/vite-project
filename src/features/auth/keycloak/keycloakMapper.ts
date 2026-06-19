import type { KeycloakJwtPayload, User } from "../types/auth.types";

export function mapTokenToUser(token: KeycloakJwtPayload): User {
  return {
    id: token.sub,
    username: token.preferred_username ?? "",
    email: token.email,
    firstName: token.given_name,
    lastName: token.family_name,
    roles: token.realm_access?.roles ?? [],
  };
}
