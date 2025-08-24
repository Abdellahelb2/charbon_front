import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            <div className="hero-section">
                <h1 className="hero-title">À propos de Coal-Trace</h1>
                <p className="hero-subtitle">
                    Précurseur de la transparence dans la chaîne d'approvisionnement du charbon grâce à la technologie blockchain innovante et aux solutions de suivi en temps réel.
                </p>
            </div>

            <div className="content-grid">
                <div className="content-card">
                    <div className="card-icon">🔍</div>
                    <h3 className="card-title">Transparence Totale</h3>
                    <p className="card-description">
                        Suivez chaque étape du parcours de votre charbon, de la mine à sa destination. Notre système de traçabilité complet garantit une visibilité totale sur toute la chaîne d'approvisionnement, avec des informations détaillées sur l’origine, le traitement et le transport.
                    </p>
                </div>

                <div className="content-card">
                    <div className="card-icon">⛓️</div>
                    <h3 className="card-title">Sécurité Blockchain</h3>
                    <p className="card-description">
                        Basée sur une technologie blockchain robuste, notre plateforme assure des enregistrements immuables et une documentation infalsifiable. Chaque transaction et chaque mouvement sont sécurisés cryptographiquement et enregistrés de manière permanente.
                    </p>
                </div>

                <div className="content-card">
                    <div className="card-icon">📊</div>
                    <h3 className="card-title">Analyses en Temps Réel</h3>
                    <p className="card-description">
                        Accédez à des outils d'analyse et de rapports complets qui fournissent des informations exploitables sur les performances de votre chaîne d'approvisionnement en charbon, les indicateurs de qualité et la conformité, en temps réel.
                    </p>
                </div>
            </div>

            <div className="mission-section">
                <h2 className="mission-title">Notre Mission</h2>
                <p className="mission-text">
                    Révolutionner l'industrie du charbon grâce à une gestion de la chaîne d'approvisionnement transparente, durable et efficace.
                    Nous croyons que la traçabilité complète n'est pas seulement une exigence — c'est le fondement d'une gestion responsable des ressources et d'une gestion environnementale durable au XXIe siècle.
                </p>
            </div>

            <div className="stats-section">
                <div className="stat-item">
                    <div className="stat-number">500+</div>
                    <div className="stat-label">Chaînes d’Approvisionnement Suivies</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number">50M+</div>
                    <div className="stat-label">Tonnes Surveillées</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number">99,9%</div>
                    <div className="stat-label">Garantie de Disponibilité</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number">24/7</div>
                    <div className="stat-label">Support Disponible</div>
                </div>
            </div>

            <div className="values-section">
                <h2 className="values-title">Nos Valeurs</h2>
                <div className="values-grid">
                    <div className="value-item">
                        <div className="value-icon">🛡️</div>
                        <h3 className="value-title">Intégrité</h3>
                        <p className="value-description">
                            Nous maintenons les normes les plus élevées en matière d'intégrité des données et de pratiques commerciales éthiques dans tout ce que nous faisons.
                        </p>
                    </div>
                    <div className="value-item">
                        <div className="value-icon">🚀</div>
                        <h3 className="value-title">Innovation</h3>
                        <p className="value-description">
                            Repousser continuellement les limites du possible en matière de technologie de chaîne d'approvisionnement et de transparence.
                        </p>
                    </div>
                    <div className="value-item">
                        <div className="value-icon">🌱</div>
                        <h3 className="value-title">Durabilité</h3>
                        <p className="value-description">
                            Engagés à promouvoir des pratiques durables et une responsabilité environnementale dans l'industrie du charbon.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
