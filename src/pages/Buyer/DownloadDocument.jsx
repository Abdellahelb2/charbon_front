import React, { useState } from 'react';
import './DownloadDocument.css';

const DownloadDocument = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');

    const documents = [
        {
            id: 1,
            lot: 'Lot A',
            fichier: 'certificat_qualite_lotA.pdf',
            type: 'Certificat',
            date: '2023-05-15',
            taille: '2.4 MB'
        },
        {
            id: 2,
            lot: 'Lot B',
            fichier: 'analyse_composition_lotB.pdf',
            type: 'Analyse',
            date: '2023-05-10',
            taille: '3.1 MB'
        },
        {
            id: 3,
            lot: 'Lot C',
            fichier: 'facture_lotC.pdf',
            type: 'Facture',
            date: '2023-05-08',
            taille: '1.8 MB'
        },
        {
            id: 4,
            lot: 'Lot A',
            fichier: 'traçabilité_lotA.pdf',
            type: 'Traçabilité',
            date: '2023-05-05',
            taille: '4.2 MB'
        },
        {
            id: 5,
            lot: 'Lot D',
            fichier: 'certificat_origine_lotD.pdf',
            type: 'Certificat',
            date: '2023-04-28',
            taille: '2.1 MB'
        },
    ];

    const documentTypes = ['all', ...new Set(documents.map(doc => doc.type))];

    const filteredDocuments = documents.filter(doc => {
        const matchesSearch = doc.lot.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doc.fichier.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'all' || doc.type === filterType;
        return matchesSearch && matchesType;
    });

    const handleDownload = (filename) => {
        // Simulate download
        console.log(`Downloading ${filename}`);
        // In a real application, this would trigger the actual file download
        alert(`Téléchargement de ${filename} simulé. En production, le fichier serait téléchargé.`);
    };

    return (
        <div className="download-document">
            <div className="document-header">
                <h2>Documents de Traçabilité du Charbon</h2>
                <p>Téléchargez les documents relatifs à vos lots de charbon</p>
            </div>

            <div className="document-controls">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Rechercher par lot ou nom de fichier..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <span className="search-icon">🔍</span>
                </div>

                <div className="filter-controls">
                    <label>Filtrer par type:</label>
                    <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                        {documentTypes.map(type => (
                            <option key={type} value={type}>
                                {type === 'all' ? 'Tous les types' : type}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="documents-table-container">
                <table className="documents-table">
                    <thead>
                    <tr>
                        <th>Lot</th>
                        <th>Nom du fichier</th>
                        <th>Type</th>
                        <th>Date</th>
                        <th>Taille</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredDocuments.length > 0 ? (
                        filteredDocuments.map(d => (
                            <tr key={d.id}>
                                <td>
                                    <span className="lot-badge">{d.lot}</span>
                                </td>
                                <td>
                                    <div className="file-info">
                                        <span className="file-icon">📄</span>
                                        <span className="file-name">{d.fichier}</span>
                                    </div>
                                </td>
                                <td>
                                        <span className={`doc-type ${d.type.toLowerCase()}`}>
                                            {d.type}
                                        </span>
                                </td>
                                <td>{d.date}</td>
                                <td>{d.taille}</td>
                                <td>
                                    <button
                                        className="download-btn"
                                        onClick={() => handleDownload(d.fichier)}
                                    >
                                        Télécharger
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="no-documents">
                                Aucun document trouvé
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            <div className="download-stats">
                <div className="stat-item">
                    <span className="stat-number">{documents.length}</span>
                    <span className="stat-label">Documents disponibles</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">
                        {documents.filter(d => d.type === 'Certificat').length}
                    </span>
                    <span className="stat-label">Certificats</span>
                </div>
            </div>
        </div>
    );
};

export default DownloadDocument;