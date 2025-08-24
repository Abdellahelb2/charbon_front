import React, { useState, useEffect}  from 'react';
import { useNavigate } from "react-router-dom";
import './Register.css';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [accountType, setAccountType] = useState('');
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('');
    const [visible, setVisible] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        const utilisateur = { fullName: name, email, password, accountType };

        try {
            const response = await fetch("http://localhost:8080/get/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(utilisateur)
            });

            const result = await response.text();
            setMessage(result);

            if (response.ok) setAlertType("success");
            else setAlertType("warning");

            setVisible(true);
            setTimeout(() => {
                navigate("/LoginPage", { state: { message: result } });
            }, 2000);
        } catch (error) {
            console.error(error);
            setMessage("Erreur lors de l'inscription.");
            setAlertType("danger");
            setVisible(true);
        }
    };
    useEffect(() => {
        if (visible) {
            const timer = setTimeout(() => {
                setVisible(false);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [visible]);

    return (
        <div className="signup-page">
            <div className="signup-card">
                <h2 className="signup-title">Créer un compte</h2>
                <p className="signup-subtitle">Inscris-toi pour commencer</p>

                <form onSubmit={handleSignup} className="signup-form">
                    <label>Nom complet</label>
                    <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Mohammed Lalami"/>
                    <select value={accountType} onChange={e => setAccountType(e.target.value)} required>
                        <option value="">Choisir un type de compte</option>
                        <option value="SocieteMiniere">Société Minière</option>
                        <option value="Cooperative">Coopérative</option>
                    </select>
                    <label>Email</label>
                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="vous@exemple.com"/>
                    <label>Mot de passe</label>
                    <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"/>
                    <button type="submit" className="signup-btn">S'inscrire</button>
                </form>

                <p className="signup-footer">Déjà inscrit ? <a href="/LoginPage">Connexion</a></p>
            </div>
            <div className={`alert-overlay ${visible ? 'show' : 'hide'}`}>
                <div className={`alert alert-${alertType}`} role="alert">
                    {message}
                </div>
            </div>
        </div>
    );
}
