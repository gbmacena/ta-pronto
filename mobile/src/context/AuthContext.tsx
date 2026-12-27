import React, { createContext, useEffect, useState, useContext } from "react";
import api from "../services/api";
import { SESSAO_ACABOU } from "../services/erros";
import { useAviso } from "../ui/Aviso";

type AuthContextType = {
  user: any;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: any) => void;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);

  async function login(email: string, password: string) {
    const res = await api.post("/users/login", { email, password });
    api.defaults.headers.common.Authorization = `Bearer ${res.data.access_token}`;
    setToken(res.data.access_token);
    setUser(res.data.user);
  }

  function logout() {
    delete api.defaults.headers.common.Authorization;
    setUser(null);
    setToken(null);
  }

  // Token vencido ou recusado (401): sai da conta e avisa.
  useEffect(() => {
    const id = api.interceptors.response.use(undefined, (e) => {
      const atual = api.defaults.headers.common.Authorization;
      // Resposta atrasada de uma sessão anterior não derruba a de agora.
      if (e.response?.status === 401 && atual && e.config.headers.Authorization === atual) {
        logout();
        useAviso.getState().avisar(SESSAO_ACABOU);
      }
      return Promise.reject(e);
    });
    return () => api.interceptors.response.eject(id);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  return useContext(AuthContext);
}
