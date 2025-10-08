import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './SignupPage.css';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'manager'
  });
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(formData);
      setIsSuccess(true);
      alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      navigate('/login');
    } catch (error) {
      alert(error.response?.data?.message || 'Une erreur est survenue lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };
  const [termePolitique, setTermePolitique] = useState(false);

  return (
    <div className="signup-container">
      {/* En-tête RED PRODUCT */}
      <div className="signup-header">
        <div className="red-product-badge">
          <h1 className="product-title">RED PRODUCT</h1>
        </div>

      </div>

      <h2 className="signup-title">
        S'inscrire en tant que Admin
      </h2>

      {/* Message de succès */}
      {isSuccess && (
        <div className="success-message">
          <div className="success-icon">✓</div>
          <span>Inscription reussie!</span>
        </div>
      )}

      {/* Formulaire */}
      <div className="signup-form-wrapper">
        <form className="signup-form" onSubmit={handleSubmit}>
          {/* Champ Nom complet */}
          <div className="form-group">
            <label htmlFor="fullName" className="form-label">
              Nom complet*
            </label>
            <div className="input-container">
              <input
                id="fullName"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Votre nom complet"
              />
            </div>
          </div>

          {/* Champ Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email*
            </label>
            <div className="input-container">
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="votre@email.com"
              />
            </div>
          </div>

          {/* Champ Mot de passe */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Mot de passe*
            </label>
            <div className="input-container">
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder="Votre mot de passe"
              />
            </div>
          </div>
          <div className="checkbox-container">
            <div className="checkbox-wrapper">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={termePolitique}
                onChange={(e) => setTermePolitique(e.target.checked)}
                className="checkbox-input"
              />
              <label htmlFor="remember-me" className="checkbox-label">
                Accepter les termes et la politique 
              </label>
            </div>
          </div>


          {/* Bouton d'inscription */}
          <div className="button-container">
            <button
              type="submit"
              className="signup-button"
            >
            {loading ? 'Inscription en cours...' : 'S\'inscrire'}
            </button>
          </div>
        </form>
      </div>
      
      <div className="links-container">
            <div className="link-item">
              <span className="link-text">Vous avez deja un compte? </span>
              <a href="/login" className="link">
                Se Connecter
              </a>
            </div>
          </div>
    </div>
  );
};

export default RegisterPage;