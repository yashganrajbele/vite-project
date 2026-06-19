import type { PropsWithChildren } from "react";
import { useAppSelector } from "../../app/store";
import { selectIsAuthenticated } from "../../features/auth/store/authSelectors";

export function RequireAuth({ children }: PropsWithChildren) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}
