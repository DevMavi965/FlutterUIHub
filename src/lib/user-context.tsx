import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useCreateUser } from "@workspace/api-client-react";

interface CurrentUser {
  id: number;
  username: string;
  email: string;
  avatarUrl: string | null;
  role: string;
}

interface UserContextValue {
  currentUser: CurrentUser | null;
  setCurrentUser: (user: CurrentUser | null) => void;
  login: (username: string) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(() => {
    try {
      const stored = localStorage.getItem("flutter_hub_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const createUser = useCreateUser();

  const login = (username: string) => {
    const email = `${username.toLowerCase()}@flutter-hub.dev`;
    createUser.mutate(
      { username, email },
      {
        onSuccess: (user) => {
          const userData: CurrentUser = {
            id: user.id,
            username: user.username,
            email: user.email,
            avatarUrl: user.avatarUrl ?? null,
            role: user.role,
          };
          setCurrentUser(userData);
          localStorage.setItem("flutter_hub_user", JSON.stringify(userData));
        },
      }
    );
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("flutter_hub_user");
  };

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useCurrentUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useCurrentUser must be used within UserProvider");
  return ctx;
}
