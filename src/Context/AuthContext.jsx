import React, { createContext, useContext, useState, useEffect } from 'react';
import AuthAPI from '../Services/AuthAPI'; 
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // --- Déconnexion ---
  const logout = async (callApi = true) => {
    // Appel optionnel à l'API pour invalider le token côté serveur
    if (callApi) {
      try {
        await AuthAPI.logout();
      } catch (error) {
        console.error('Erreur lors du logout serveur (l\'état local sera nettoyé) :', error);
      }
    }
    localStorage.removeItem('authToken');
    setUser(null);
    navigate('/login');
  };

  // --- Vérification initiale du token ---
  const loadUserFromToken = async () => {
    // Vérifie si un token est stocké
    const token = localStorage.getItem('authToken');

    if (token) {
      try {
        const response = await AuthAPI.getMe();
        setUser(response.user); 
      } catch (error) {
        console.error('Échec vérification token :', error);
        logout(false);
      }
    }
    setLoading(false); 
  };

  useEffect(() => {
    loadUserFromToken();
  }, []);

  // --- Connexion ---
  const login = async (email,password) => {
    try {
      const response = await AuthAPI.login(email,password);
      
      // Accès à l'objet imbriqué 'data'
      const authData = response; 

      // Stockage des tokens
      localStorage.setItem('authToken', authData.access_token);

      // Mise à jour de l'état utilisateur (CONNEXION)
      setUser(authData.user);
      
      setLoading(false); 
      return authData.user;
    } catch (error) {
      throw error; 
    }
  };

  // --- Inscription (CORRIGÉE : Pas de connexion automatique) ---
  const register = async (registerData) => {
    try {
        const response = await AuthAPI.register(registerData);


        setLoading(false); 

        // Retourne la réponse pour le composant d'inscription
        return response; 
    } catch (error) {
        console.error("Erreur register (AuthContext) :", error);
        throw error;
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout,
    register,
  };

  return (
    <AuthContext.Provider value={value}>
      {loading
        ? <div className="flex min-h-screen items-center justify-center text-lg text-gray-700">
            Chargement de l'application...
          </div>
        : children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;