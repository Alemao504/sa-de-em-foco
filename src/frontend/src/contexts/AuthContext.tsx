// Stub — auth logic moved to App.tsx
import { createContext, useContext } from "react";

const AuthContext = createContext<null>(null);
export const AuthProvider = ({ children }: { children: React.ReactNode }) => (
  <AuthContext.Provider value={null}>{children}</AuthContext.Provider>
);
export const useAuth = () => useContext(AuthContext);
