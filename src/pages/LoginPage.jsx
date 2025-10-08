

import React, { useState } from 'react';
import './LoginForm.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';


const LoginForm = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!credentials.email || !credentials.password) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    try {
      setLoading(true);
      login(credentials.email,credentials.password);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }
  return (
    <div className="login-container">
      {/* En-tête RED PRODUCT */}
      <div className="login-header">
        <div className="red-product-badge">
          <h1 className="product-title">RED PRODUCT</h1>
        </div>
        <div className="product-dimensions">
          <span>178 × 22</span>
        </div>
      </div>

      {/* Titre */}
      <h2 className="login-title">
        Connectez-vous en tant que Admin
      </h2>

      {/* Formulaire */}
      <div className="login-form-wrapper">
        <form className="login-form" onSubmit={handleSubmit}>
          {/* Champ Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              E-mail
            </label>
            <div className="input-container">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                className="form-input"
                placeholder="votre@email.com"
              />
            </div>
          </div>

          {/* Champ Mot de passe */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Mot de passe
            </label>
            <div className="input-container">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="form-input"
                placeholder="Votre mot de passe"
              />
            </div>
          </div>

          {/* Case à cocher "Gardez-moi connecté" */}
          <div className="checkbox-container">
            <div className="checkbox-wrapper">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="checkbox-input"
              />
              <label htmlFor="remember-me" className="checkbox-label">
                Gardez-moi connecté
              </label>
            </div>
          </div>

          {/* Bouton de connexion */}
          <div className="button-container">
            <button
              type="submit"
              className="login-button"
            >
              Se connecter
            </button>
          </div>
        </form>
      </div>
          {/* Liens supplémentaires */}
    <div className="links-container">
    <div className="link-item">
      <a href="#" className="link">
        Mot de passe oublié?
      </a>
    </div>
    <div className="link-item">
      <span className="link-text">Vous n'avez pas de compte? </span>
      <a href="/register" className="link">
        S'inscrire
      </a>
    </div>
    </div>  
    </div>

  );
};

export default LoginForm;