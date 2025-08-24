import React from 'react';
import { FaSatelliteDish, FaChartLine, FaBell } from 'react-icons/fa';
import './MainPage.css';

export default function MainPage() {
    return (
        <main className="main">
            <section className="hero">
                <div className="heroContent">
                    <div className="heroText">
                        <div className="badge">
                            Chaîne d'approvisionnement nouvelle génération
                        </div>
                        <h1 className="heroTitle">
                            Plateforme de Traçabilité
                            <span className="gradientText"> du Charbon - Région de Jerada</span>
                        </h1>
                        <p className="heroSubtitle">
                            Optimisez la gestion, sécurisez les transactions, garantissez la transparence.

                            Notre solution révolutionne la commercialisation du charbon extrait à Jerada en offrant une traçabilité complète du site d'extraction jusqu'au point de vente. Elle permet une gestion intelligente des stocks, une transparence totale des opérations commerciales et une vérification fiable à chaque étape du transport.
                            Un outil essentiel pour un secteur plus responsable, plus efficace et plus transparent.
                        </p>
                        <div className="socialProof">
                            <div className="proofItem">
                                <span>Plus de 500 Coopérative nous font confiance</span>
                            </div>
                            <div className="proofItem">
                                <span>Garantie de disponibilité à 99,9%</span>
                            </div>
                        </div>
                    </div>
                    <div className="heroVisual">
                        <div className="coalImageContainer">
                            <img
                                src="https://www.wattco.com/wp-content/uploads/2013/08/shutterstock_773326039-scaled.jpg"
                                alt="Extraction de charbon - Jerada"
                                className="coalImage"
                            />
                            <div className="imageOverlay">
                            </div>
                        </div>

                        <div className="floatingCard">
                            <div className="cardHeader">
                                <div className="cardDot"></div>
                                <div className="cardDot"></div>
                                <div className="cardDot"></div>
                            </div>
                            <div className="cardContent">
                                <div className="metricRow">
                                    <div className="metric">
                                        <div className="metricValue">2 847</div>
                                        <div className="metricLabel">Expéditions actives</div>
                                    </div>
                                    <div className="metric">
                                        <div className="metricValue">98,7%</div>
                                        <div className="metricLabel">Livraisons à temps</div>
                                    </div>
                                </div>
                                <div className="chartPlaceholder">
                                    <div className="chartBar" style={{height: '40%'}}></div>
                                    <div className="chartBar" style={{height: '70%'}}></div>
                                    <div className="chartBar" style={{height: '55%'}}></div>
                                    <div className="chartBar" style={{height: '85%'}}></div>
                                    <div className="chartBar" style={{height: '65%'}}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="featuresSection">
                <div className="sectionHeader">
                    <h2 className="featuresTitle">Fonctionnalités puissantes pour des opérations modernes</h2>
                    <p className="featuresSubtitle">
                        Tout ce dont vous avez besoin pour optimiser votre chaîne d'approvisionnement en charbon sur une plateforme intégrée
                    </p>
                </div>
                <div className="featuresGrid">
                    <div className="featureItem">
                        <div
                            className="featureIcon"
                            style={{ background: 'linear-gradient(135deg, #f97316, #fb923c)' }}
                        >
                            <FaSatelliteDish color="#fff" size={30} />
                        </div>
                        <h3 className="featureHeading">Suivi en temps réel</h3>
                        <p className="featureText">
                            Surveillez chaque expédition avec une précision GPS, des mises à jour en temps réel et des ETA prédictifs
                            alimentés par des algorithmes d'apprentissage automatique.
                        </p>
                        <div className="featureStats">
                            <div className="stat">
                                <div className="statNumber">24/7</div>
                                <div className="statLabel">Surveillance</div>
                            </div>
                            <div className="stat">
                                <div className="statNumber">1 sec</div>
                                <div className="statLabel">Mises à jour</div>
                            </div>
                        </div>
                    </div>

                    <div className="featureItem">
                        <div
                            className="featureIcon"
                            style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)' }}
                        >
                            <FaChartLine color="#fff" size={30} />
                        </div>
                        <h3 className="featureHeading">Analyses avancées</h3>
                        <p className="featureText">
                            Transformez les données brutes en informations exploitables grâce à des analyses pilotées par l'IA,
                            des tableaux de bord personnalisés et la modélisation prédictive.
                        </p>
                        <div className="featureStats">
                            <div className="stat">
                                <div className="statNumber">50+</div>
                                <div className="statLabel">Indicateurs clés</div>
                            </div>
                            <div className="stat">
                                <div className="statNumber">IA</div>
                                <div className="statLabel">Piloté</div>
                            </div>
                        </div>
                    </div>

                    <div className="featureItem">
                        <div
                            className="featureIcon"
                            style={{ background: 'linear-gradient(135deg, #ef4444, #f87171)' }}
                        >
                            <FaBell color="#fff" size={30} />
                        </div>
                        <h3 className="featureHeading">Alertes intelligentes</h3>
                        <p className="featureText">
                            Restez en avance sur les perturbations grâce à des notifications intelligentes, des workflows automatisés,
                            et des systèmes proactifs de gestion des risques.
                        </p>
                        <div className="featureStats">
                            <div className="stat">
                                <div className="statNumber">Zéro</div>
                                <div className="statLabel">Retards</div>
                            </div>
                            <div className="stat">
                                <div className="statNumber">Instantané</div>
                                <div className="statLabel">Alertes</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}