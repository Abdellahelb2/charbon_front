import React, { useState } from 'react';
import './ResetPassword.css';

export default function ResetPassword() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleReset = (e) => {
        e.preventDefault();

        console.log('Demande de réinitialisation envoyée pour:', email);

        setSubmitted(true);
    };

    return (
        <div className="signup-page">
            <div className="signup-card">
                <h2 className="signup-title">Réinitialiser le mot de passe</h2>
                <p className="signup-subtitle">
                    Entrez votre adresse email pour recevoir un lien de réinitialisation.
                </p>

                {!submitted ? (
                    <form onSubmit={handleReset} className="signup-form">
                        <label>Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="vous@exemple.com"
                        />

                        <button type="submit" className="signup-btn">
                            Envoyer le lien
                        </button>
                    </form>
                ) : (
                    <p style={{ marginTop: '1.5rem', color: '#10b981' }}>
                        ✔️ Email de réinitialisation envoyé ! Vérifie ta boîte de réception.
                    </p>
                )}

                <p className="signup-footer">
                    Retour à la <a href="/LoginPage">connexion</a>
                </p>
            </div>
        </div>
    );
}
