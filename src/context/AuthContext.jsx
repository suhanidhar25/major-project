import { useMemo, useState } from "react";
import AuthContext from "./authStore";
import {
  loginDemoUser,
  logoutDemoUser,
  registerDemoUser,
  restoreSession,
} from "../services/authService";

function AuthProvider({ children }) {
  const [registrationPending, setRegistrationPending] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      return restoreSession();
    } catch (error) {
      console.error("Could not restore the HomeValue demo session.", error);
      return null;
    }
  });

  const register = async (details) => {
    const sessionUser = await registerDemoUser(details);
    setUser(sessionUser);
    setRegistrationPending(true);
    return sessionUser;
  };

  const login = async (credentials) => {
    const sessionUser = await loginDemoUser(credentials);
    setUser(sessionUser);
    setRegistrationPending(false);
    return sessionUser;
  };

  const logout = () => {
    logoutDemoUser();
    setUser(null);
    setRegistrationPending(false);
  };

  const finishRegistration = () => setRegistrationPending(false);

  const value = useMemo(
    () => ({
      user,
      register,
      login,
      logout,
      registrationPending,
      finishRegistration,
    }),
    [user, registrationPending],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
