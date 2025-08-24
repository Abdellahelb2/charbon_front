import React, { useState, useMemo } from 'react';
import {
    Search,
    Filter,
    Eye,
    Phone,
    Mail,
    MapPin,
    Calendar,
    Package,
    TrendingUp,
    Star,
    Truck,
    Shield,
    CheckCircle,
    AlertTriangle,
    Clock,
    BarChart3
} from 'lucide-react';
import './SalesList.css';

const CoalTraceability = () => {
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('date');
    const [filterBy, setFilterBy] = useState('all');
    const [viewMode, setViewMode] = useState('table');

    const lots = [
        {
            id: 'CH001',
            designation: 'Lot Anthracite Premium - Zone A1',
            quantite: '25T',
            prix: 15000,
            prixUnitaire: 600,
            devise: 'MAD',
            type: 'Anthracite',
            extracteur: 'Coopérative Jerada Nord',
            telephone: '+212 6 12 34 56 78',
            email: 'nord@jerada-coop.ma',
            siteExtraction: 'Mine Hassi Blal',
            coordonnees: '34.3128°N, 2.1625°W',
            dateExtraction: '2024-08-20',
            dateValidation: '2024-08-21',
            qualite: 'Premium',
            humidite: '8%',
            cendres: '12%',
            soufre: '0.8%',
            pouvoirCalorifique: '7200 kcal/kg',
            certification: 'ISO 17025',
            transporteur: 'Transport Jerada Express',
            numeroConvoi: 'TJE-2024-156',
            statusTransport: 'En Transit',
            destinataire: 'Centrale Thermique Jorf Lasfar',
            rating: 4.9,
            vues: 234,
            status: 'Validé',
            etapeActuelle: 'Transport',
            progression: 65
        },
        {
            id: 'CH002',
            designation: 'Lot Charbon Bitumineux - Zone B3',
            quantite: '40T',
            prix: 22000,
            prixUnitaire: 550,
            devise: 'MAD',
            type: 'Bitumineux',
            extracteur: 'Société Minière Jerada Sud',
            telephone: '+212 6 87 65 43 21',
            email: 'sud@mining-jerada.ma',
            siteExtraction: 'Carrière Touissit',
            coordonnees: '34.2845°N, 2.1892°W',
            dateExtraction: '2024-08-19',
            dateValidation: '2024-08-20',
            qualite: 'Standard',
            humidite: '10%',
            cendres: '15%',
            soufre: '1.2%',
            pouvoirCalorifique: '6800 kcal/kg',
            certification: 'ONSSA',
            transporteur: 'Logistique Atlas',
            numeroConvoi: 'LA-2024-089',
            statusTransport: 'Livré',
            destinataire: 'Cimenterie Holcim Fès',
            rating: 4.6,
            vues: 187,
            status: 'Livré',
            etapeActuelle: 'Livraison',
            progression: 100
        },
        {
            id: 'CH003',
            designation: 'Lot Lignite - Zone C2',
            quantite: '18T',
            prix: 8500,
            prixUnitaire: 472,
            devise: 'MAD',
            type: 'Lignite',
            extracteur: 'Coopérative Jerada Centre',
            telephone: '+212 6 11 22 33 44',
            email: 'centre@jerada-mining.ma',
            siteExtraction: 'Site Ain Beni Mathar',
            coordonnees: '34.3256°N, 2.1453°W',
            dateExtraction: '2024-08-18',
            dateValidation: '2024-08-19',
            qualite: 'Standard',
            humidite: '15%',
            cendres: '20%',
            soufre: '2.1%',
            pouvoirCalorifique: '5200 kcal/kg',
            certification: 'Ministère Énergie',
            transporteur: 'Trans-Orient',
            numeroConvoi: 'TO-2024-234',
            statusTransport: 'En Attente',
            destinataire: 'Usine Sucrière Suta',
            rating: 4.3,
            vues: 156,
            status: 'En Attente',
            etapeActuelle: 'Validation',
            progression: 40
        },
        {
            id: 'CH004',
            designation: 'Lot Anthracite Spécial - Zone A2',
            quantite: '30T',
            prix: 19500,
            prixUnitaire: 650,
            devise: 'MAD',
            type: 'Anthracite',
            extracteur: 'Mining Solutions Jerada',
            telephone: '+212 6 55 44 33 22',
            email: 'solutions@msj-mining.ma',
            siteExtraction: 'Mine Oued Amelil',
            coordonnees: '34.3087°N, 2.1734°W',
            dateExtraction: '2024-08-17',
            dateValidation: '2024-08-18',
            qualite: 'Premium',
            humidite: '6%',
            cendres: '8%',
            soufre: '0.5%',
            pouvoirCalorifique: '7800 kcal/kg',
            certification: 'ISO 17025 + CE',
            transporteur: 'Jerada Logistics Pro',
            numeroConvoi: 'JLP-2024-445',
            statusTransport: 'Programmé',
            destinataire: 'Export Port Casablanca',
            rating: 4.8,
            vues: 298,
            status: 'Programmé',
            etapeActuelle: 'Préparation',
            progression: 25
        }
    ];

    const filteredAndSortedLots = useMemo(() => {
        let filtered = lots.filter(lot =>
            lot.designation.toLowerCase().includes(search.toLowerCase()) ||
            lot.extracteur.toLowerCase().includes(search.toLowerCase()) ||
            lot.siteExtraction.toLowerCase().includes(search.toLowerCase()) ||
            lot.destinataire.toLowerCase().includes(search.toLowerCase())
        );

        if (filterBy !== 'all') {
            filtered = filtered.filter(lot => lot.status === filterBy);
        }

        return filtered.sort((a, b) => {
            switch (sortBy) {
                case 'prix':
                    return a.prix - b.prix;
                case 'prixDesc':
                    return b.prix - a.prix;
                case 'quantite':
                    return parseInt(a.quantite) - parseInt(b.quantite);
                case 'date':
                    return new Date(b.dateExtraction) - new Date(a.dateExtraction);
                case 'rating':
                    return b.rating - a.rating;
                case 'progression':
                    return b.progression - a.progression;
                default:
                    return 0;
            }
        });
    }, [search, sortBy, filterBy]);

    const getStatusBadge = (status) => {
        const badges = {
            'Validé': 'status-badge status-validated',
            'En Transit': 'status-badge status-transit',
            'Livré': 'status-badge status-delivered',
            'En Attente': 'status-badge status-waiting',
            'Programmé': 'status-badge status-scheduled'
        };
        return badges[status] || 'status-badge status-default';
    };

    const getQualityBadge = (qualite) => {
        const badges = {
            'Premium': 'quality-badge quality-premium',
            'Standard': 'quality-badge quality-standard'
        };
        return badges[qualite] || 'quality-badge quality-default';
    };

    const getTypeIcon = (type) => {
        const icons = {
            'Anthracite': '🖤',
            'Bitumineux': '⚫',
            'Lignite': '🤎'
        };
        return icons[type] || '⚫';
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const getProgressColor = (progression) => {
        if (progression >= 80) return 'progress-high';
        if (progression >= 50) return 'progress-medium';
        return 'progress-low';
    };

    return (
        <div className="coal-platform">
            <div className="platform-container">
                {/* Header */}


                {/* Controls */}
                <div className="platform-controls">
                    <div className="controls-grid">
                        <div className="search-container">
                            <Search className="search-icon" />
                            <input
                                type="text"
                                placeholder="Rechercher lot, extracteur, site, destinataire..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        <div className="filter-container">
                            <Filter className="filter-icon" />
                            <select
                                value={filterBy}
                                onChange={(e) => setFilterBy(e.target.value)}
                                className="filter-select"
                            >
                                <option value="all">Tous les statuts</option>
                                <option value="Validé">Validé</option>
                                <option value="En Transit">En Transit</option>
                                <option value="Livré">Livré</option>
                                <option value="En Attente">En Attente</option>
                                <option value="Programmé">Programmé</option>
                            </select>
                        </div>

                        <div className="sort-container">
                            <TrendingUp className="sort-icon" />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="sort-select"
                            >
                                <option value="date">Plus récent</option>
                                <option value="prix">Prix croissant</option>
                                <option value="prixDesc">Prix décroissant</option>
                                <option value="quantite">Quantité</option>
                                <option value="rating">Meilleure note</option>
                                <option value="progression">Progression</option>
                            </select>
                        </div>

                        <div className="view-toggle">
                            <button
                                onClick={() => setViewMode('table')}
                                className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                            >
                                Tableau
                            </button>
                            <button
                                onClick={() => setViewMode('cards')}
                                className={`toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
                            >
                                Cartes
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                {viewMode === 'table' ? (
                    <div className="table-container">
                        <div className="table-wrapper">
                            <table className="lots-table">
                                <thead>
                                <tr>
                                    <th>Lot & Type</th>
                                    <th>Quantité</th>
                                    <th>Prix Total</th>
                                    <th>Site d'Extraction</th>
                                    <th>Progression</th>
                                    <th>Statut</th>
                                    <th>Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filteredAndSortedLots.map((lot) => (
                                    <tr key={lot.id} className="table-row">
                                        <td>
                                            <div className="lot-info">
                                                <div className="lot-header">
                                                    <span className="lot-type-icon">{getTypeIcon(lot.type)}</span>
                                                    <span className="lot-id">#{lot.id}</span>
                                                </div>
                                                <div className="lot-title">{lot.designation}</div>
                                                <div className="lot-details">
                                                        <span className={getQualityBadge(lot.qualite)}>
                                                            {lot.qualite}
                                                        </span>
                                                    <div className="rating">
                                                        <Star className="star-icon" />
                                                        {lot.rating}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="quantity-info">
                                                <Package className="package-icon" />
                                                <span className="quantity-value">{lot.quantite}</span>
                                            </div>
                                            <div className="calorific-value">
                                                {lot.pouvoirCalorifique}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="price-info">
                                                <div className="total-price">
                                                    {lot.prix.toLocaleString()} {lot.devise}
                                                </div>
                                                <div className="unit-price">
                                                    {lot.prixUnitaire} MAD/T
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="site-info">
                                                <div className="extracteur">{lot.extracteur}</div>
                                                <div className="site-details">
                                                    <MapPin className="location-icon" />
                                                    {lot.siteExtraction}
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="progress-container">
                                                <div className="progress-info">
                                                    <span className="progress-text">{lot.etapeActuelle}</span>
                                                    <span className="progress-percent">{lot.progression}%</span>
                                                </div>
                                                <div className="progress-bar">
                                                    <div
                                                        className={`progress-fill ${getProgressColor(lot.progression)}`}
                                                        style={{width: `${lot.progression}%`}}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                                <span className={getStatusBadge(lot.status)}>
                                                    {lot.status}
                                                </span>
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button className="action-btn view-btn" title="Voir détails">
                                                    <Eye className="btn-icon" />
                                                </button>
                                                <button className="action-btn contact-btn" title="Contacter">
                                                    <Phone className="btn-icon" />
                                                </button>
                                                <button className="action-btn track-btn" title="Suivre transport">
                                                    <Truck className="btn-icon" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="cards-container">
                        {filteredAndSortedLots.map((lot) => (
                            <div key={lot.id} className="lot-card">
                                <div className="card-header">
                                    <div className="card-header-left">
                                        <span className="lot-type-icon">{getTypeIcon(lot.type)}</span>
                                        <div className="card-title-section">
                                            <div className="card-id">#{lot.id}</div>
                                            <h3 className="card-title">{lot.designation}</h3>
                                        </div>
                                    </div>
                                    <span className={getStatusBadge(lot.status)}>
                                        {lot.status}
                                    </span>
                                </div>

                                <div className="card-content">
                                    <div className="card-section">
                                        <div className="section-header">
                                            <Shield className="section-icon" />
                                            <span>Informations Extraction</span>
                                        </div>
                                        <div className="info-grid">
                                            <div className="info-item">
                                                <span className="info-label">Extracteur:</span>
                                                <span className="info-value">{lot.extracteur}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Site:</span>
                                                <span className="info-value">{lot.siteExtraction}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Date extraction:</span>
                                                <span className="info-value">{formatDate(lot.dateExtraction)}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Certification:</span>
                                                <span className="info-value">{lot.certification}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-section">
                                        <div className="section-header">
                                            <BarChart3 className="section-icon" />
                                            <span>Caractéristiques Techniques</span>
                                        </div>
                                        <div className="tech-specs">
                                            <div className="spec-item">
                                                <span className="spec-label">Quantité:</span>
                                                <span className="spec-value primary">{lot.quantite}</span>
                                            </div>
                                            <div className="spec-item">
                                                <span className="spec-label">Pouvoir calorifique:</span>
                                                <span className="spec-value">{lot.pouvoirCalorifique}</span>
                                            </div>
                                            <div className="spec-item">
                                                <span className="spec-label">Humidité:</span>
                                                <span className="spec-value">{lot.humidite}</span>
                                            </div>
                                            <div className="spec-item">
                                                <span className="spec-label">Cendres:</span>
                                                <span className="spec-value">{lot.cendres}</span>
                                            </div>
                                        </div>
                                        <div className="quality-rating">
                                            <span className={getQualityBadge(lot.qualite)}>
                                                {lot.qualite}
                                            </span>
                                            <div className="rating">
                                                <Star className="star-icon" />
                                                {lot.rating} ({lot.vues} vues)
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-section">
                                        <div className="section-header">
                                            <Truck className="section-icon" />
                                            <span>Transport & Livraison</span>
                                        </div>
                                        <div className="transport-info">
                                            <div className="transport-details">
                                                <div className="info-item">
                                                    <span className="info-label">Transporteur:</span>
                                                    <span className="info-value">{lot.transporteur}</span>
                                                </div>
                                                <div className="info-item">
                                                    <span className="info-label">N° Convoi:</span>
                                                    <span className="info-value mono">{lot.numeroConvoi}</span>
                                                </div>
                                                <div className="info-item">
                                                    <span className="info-label">Destinataire:</span>
                                                    <span className="info-value">{lot.destinataire}</span>
                                                </div>
                                            </div>
                                            <div className="progress-section">
                                                <div className="progress-header">
                                                    <span className="progress-label">{lot.etapeActuelle}</span>
                                                    <span className="progress-percent">{lot.progression}%</span>
                                                </div>
                                                <div className="progress-bar">
                                                    <div
                                                        className={`progress-fill ${getProgressColor(lot.progression)}`}
                                                        style={{width: `${lot.progression}%`}}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-section">
                                        <div className="section-header">
                                            <TrendingUp className="section-icon" />
                                            <span>Information Commerciale</span>
                                        </div>
                                        <div className="commercial-info">
                                            <div className="price-section">
                                                <div className="total-price">
                                                    {lot.prix.toLocaleString()} {lot.devise}
                                                </div>
                                                <div className="unit-price">
                                                    {lot.prixUnitaire} MAD/T
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-footer">
                                    <div className="footer-buttons">
                                        <button className="footer-btn primary">
                                            <Eye className="btn-icon" />
                                            Voir Détails
                                        </button>
                                        <button className="footer-btn secondary">
                                            <Truck className="btn-icon" />
                                            Suivre Transport
                                        </button>
                                        <button className="footer-btn contact">
                                            <Phone className="btn-icon" />
                                            Contacter
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {filteredAndSortedLots.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-icon">
                            <Package className="empty-package-icon" />
                        </div>
                        <h3 className="empty-title">Aucun lot trouvé</h3>
                        <p className="empty-description">
                            Aucun lot de charbon ne correspond à vos critères de recherche.
                            Modifiez vos filtres ou votre recherche.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CoalTraceability;