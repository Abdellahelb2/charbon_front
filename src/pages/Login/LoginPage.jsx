import React, { useState } from 'react';
import './LoginPage.css';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');
        setAlertType('');

        try {
            const response = await fetch('http://localhost:8080/get/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.text();
                setMessage(data);
                setAlertType('success');

                localStorage.setItem("userEmail", email);
                setTimeout(() => navigate('/BuyerDashboard'), 1500);
            } else {
                const err = await response.text();
                setMessage(err);
                setAlertType('danger');
            }
        } catch (error) {
            setMessage('Erreur serveur.');
            setAlertType('danger');
        }
    };
    return (
        <div className="login-page">
            {message && (
            <div className={`alert alert-${alertType}`}>
                {message}
            </div>
        )}
            <div className="login-card">
                <h2 className="login-title">Bienvenue</h2>
                <p className="login-subtitle">Veuillez vous connecter à votre compte</p>



                <form className="login-form" onSubmit={handleLogin}>
                    <label>Email</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Mot de passe</label>
                    <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" className="login-btn">Se connecter</button>
                </form>

                <p className="login-footer">
                    Vous n'avez pas de compte ? <span><Link to="/Register">S'inscrire</Link></span>
                </p>
                <p className="signup-footer">
                    <Link to="/ResetPassword">Mot de passe oublié ?</Link>
                </p>
            </div>
        </div>
    );
}

