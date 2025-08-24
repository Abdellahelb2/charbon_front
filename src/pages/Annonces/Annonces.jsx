import React, { useState } from 'react';
import './Annonces.css';

const annoncesData = [
    {
        id: 1,
        ref: 'LOT-001',
        quantity: 50,
        price: 500,
        status: 'Actif',
        date: '2025-07-21',
        location: 'Dépôt Jerada',
        description: 'Lot de haute qualité, extraction récente'
    },
    {
        id: 2,
        ref: 'LOT-002',
        quantity: 80,
        price: 480,
        status: 'Actif',
        date: '2025-07-22',
        location: 'Dépôt Jerada',
        description: 'Excellent rapport qualité-prix'
    },
    {
        id: 3,
        ref: 'LOT-003',
        quantity: 120,
        price: 520,
        status: 'Réservé',
        date: '2025-07-20',
        location: 'Dépôt Oujda',
        description: 'Grande quantité disponible'
    },
    {
        id: 4,
        ref: 'LOT-004',
        quantity: 75,
        price: 490,
        status: 'Actif',
        date: '2025-07-23',
        location: 'Dépôt Casablanca',
        description: 'Transport inclus dans la région'
    }
];

export default function Annonces() {
    const [filter, setFilter] = useState('Tous');
    const [sortBy, setSortBy] = useState('date');

    const filteredData = annoncesData.filter(lot =>
        filter === 'Tous' || lot.status === filter
    );

    const sortedData = [...filteredData].sort((a, b) => {
        switch (sortBy) {
            case 'price':
                return a.price - b.price;
            case 'quantity':
                return b.quantity - a.quantity;
            case 'date':
            default:
                return new Date(b.date) - new Date(a.date);
        }
    });

    const handleReservation = (lot) => {
        alert(`Demande de réservation pour ${lot.ref}\nQuantité: ${lot.quantity}T\nPrix total: ${lot.quantity * lot.price} MAD`);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    return (
        <div className="annonces-container">
            <header className="annonces-header">
                <h1 className="title">
                    <span className="title-icon">🏭</span>
                    Marketplace des Lots Miniers
                    <span className="title-subtitle">Découvrez nos lots disponibles</span>
                </h1>

                <div className="controls-bar">
                    <div className="filter-section">
                        <label htmlFor="status-filter">Statut:</label>
                        <select
                            id="status-filter"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="filter-select"
                        >
                            <option value="Tous">Tous les lots</option>
                            <option value="Actif">Disponibles</option>
                            <option value="Réservé">Réservés</option>
                        </select>
                    </div>

                    <div className="sort-section">
                        <label htmlFor="sort-select">Trier par:</label>
                        <select
                            id="sort-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="sort-select"
                        >
                            <option value="date">Date (récent)</option>
                            <option value="price">Prix (croissant)</option>
                            <option value="quantity">Quantité (décroissant)</option>
                        </select>
                    </div>
                </div>
            </header>

            <div className="stats-bar">
                <div className="stat-item">
                    <span className="stat-number">{sortedData.length}</span>
                    <span className="stat-label">Lots affichés</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">{sortedData.reduce((sum, lot) => sum + lot.quantity, 0)}</span>
                    <span className="stat-label">Tonnes disponibles</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">{sortedData.filter(lot => lot.status === 'Actif').length}</span>
                    <span className="stat-label">Lots disponibles</span>
                </div>
            </div>

            <div className="lots-grid">
                {sortedData.map((lot) => (
                    <article className="lot-card" key={lot.id}>
                        <div className="card-header">
                            <h3 className="lot-reference">{lot.ref}</h3>
                            <span className={`status-badge ${lot.status.toLowerCase().replace('é', 'e')}`}>
                                {lot.status}
                            </span>
                        </div>

                        <div className="card-content">
                            <p className="lot-description">{lot.description}</p>

                            <div className="lot-details">
                                <div className="detail-item">
                                    <span className="detail-icon">⚖️</span>
                                    <div className="detail-info">
                                        <span className="detail-label">Quantité</span>
                                        <span className="detail-value">{lot.quantity} Tonnes</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <span className="detail-icon">💰</span>
                                    <div className="detail-info">
                                        <span className="detail-label">Prix unitaire</span>
                                        <span className="detail-value">{lot.price} MAD/T</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <span className="detail-icon">📅</span>
                                    <div className="detail-info">
                                        <span className="detail-label">Date</span>
                                        <span className="detail-value">{formatDate(lot.date)}</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <span className="detail-icon">📍</span>
                                    <div className="detail-info">
                                        <span className="detail-label">Lieu</span>
                                        <span className="detail-value">{lot.location}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="price-total">
                                <span className="price-label">Prix total:</span>
                                <span className="price-amount">
                                    {(lot.quantity * lot.price).toLocaleString('fr-FR')} MAD
                                </span>
                            </div>
                        </div>

                        <div className="card-actions">
                            <button
                                className={`btn-action ${lot.status === 'Réservé' ? 'btn-disabled' : 'btn-reserve'}`}
                                onClick={() => handleReservation(lot)}
                                disabled={lot.status === 'Réservé'}
                            >
                                {lot.status === 'Réservé' ? (
                                    <>🔒 Lot réservé</>
                                ) : (
                                    <>📦 Réserver ce lot</>
                                )}
                            </button>
                            <button className="btn-details">
                                📋 Plus de détails
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            {sortedData.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">📦</div>
                    <h3>Aucun lot trouvé</h3>
                    <p>Aucun lot ne correspond à vos critères de recherche.</p>
                </div>
            )}
        </div>
    );
}