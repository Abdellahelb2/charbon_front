import React from 'react';
import './RegisterAcheteur.css';

export default function RegisterAcheteur() {
    return (
        <div className="signup-page">
            <div className="signup-card">
                <h2 className="signup-title">Créer un compte Acheteur</h2>
                <p className="signup-subtitle">Rejoignez notre plateforme pour acheter du charbon en toute simplicité</p>

                <form className="signup-form">
                    <label>Nom complet</label>
                    <input
                        type="text"
                        required
                        placeholder="Mohammed Lalami"
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        required
                        placeholder="vous@exemple.com"
                    />

                    <label>Mot de passe</label>
                    <input
                        type="password"
                        required
                        placeholder="••••••••"
                    />

                    <button type="submit" className="signup-btn">S'inscrire</button>
                </form>

                <p className="signup-footer">
                    Déjà inscrit ? <a href="/LoginPage">Connexion</a>
                </p>
            </div>
        </div>
    );
}
