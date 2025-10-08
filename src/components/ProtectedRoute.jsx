import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom'; 
import { useAuth } from '../Context/AuthContext'; 

/**
 * Composant de Route Protégée.
 * * Ce composant vérifie l'état d'authentification et les permissions (rôle) 
 * avant d'autoriser l'accès à la route enfant (<Outlet />).
 * * @param {boolean} [props.isManager=false] Requis pour les routes d'administration.
 */
const ProtectedRoute = ({ isManager = false }) => {
    const { user, isAuthenticated, loading } = useAuth();
    const location = useLocation(); 

    // 1. GESTION DU CHARGEMENT
    // Pendant que l'application vérifie le token, on affiche un message de chargement
    if (loading) {
        return <div className="flex min-h-screen items-center justify-center text-lg text-gray-700">Vérification de l'accès...</div>;
    }

    // 2. VÉRIFICATION DE L'AUTHENTIFICATION (Le blocage principal)
    // Si l'utilisateur n'est PAS authentifié (même après l'initialisation 'loading'),
    // on le renvoie vers la page de connexion.
    if (!isAuthenticated) {
        console.log("ProtectedRoute: Utilisateur non authentifié. Redirection vers /login.");
        // Redirige vers /login et stocke l'URL demandée (location.pathname) pour revenir après la connexion
        return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    }

    // 3. VÉRIFICATION DES PERMISSIONS (RÔLE)
    // Si la route nécessite les droits d'administration (isAdmin=true)
    if (isManager) {
        // Vérifie si l'utilisateur existe ET si son rôle n'est PAS 'admin'
        if (!user || user.role !== 'manager') {
            console.warn("ProtectedRoute: Accès refusé. Rôle insuffisant.");
            // Redirige vers la racine (ou une page 403 d'accès refusé)
            return <Navigate to="/" replace />; 
        }
    }

    // 4. ACCÈS AUTORISÉ
    // Si toutes les vérifications sont passées, on rend la route enfant via <Outlet />
    console.log("ProtectedRoute: Accès autorisé.");
    return <Outlet />; 
};

export default ProtectedRoute;