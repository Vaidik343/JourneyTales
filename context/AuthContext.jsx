import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { ENDPOINTS } from "../api/endpoints";
import api from "./../api/axiosInstance";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  //restore token on app start

  const restoreSession = useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem("accessToken");
      if (token) {
        setAccessToken(token);
        setIsAuthenticated(true);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, []);

  // login

  const login = useCallback(async (payload) => {
    try {
      setLoading(true);

      const { data } = await api.post(ENDPOINTS.AUTH.LOGIN, payload);

      await AsyncStorage.setItem("accessToken", data.accessToken);

      setAccessToken(data.accessToken);
      setIsAuthenticated(true);

      return true || res.data;
    } catch (error) {
      throw error;
    }
  }, []);

  // logout
  const logout = useCallback(async () => {
    try {
      const { data } = await api.post(ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      throw error;
    }
  }, []);

  const value = useMemo(
    () => ({
      accessToken,
      isAuthenticated,
      loading,
      login,
      logout,
    }),
    [accessToken, isAuthenticated, loading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
