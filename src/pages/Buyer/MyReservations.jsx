import React, { useState } from 'react';

const MyReservations = () => {
    const [reservations, setReservations] = useState([
        {
            id: 1,
            lot: 'LOT-CHB-001',
            status: 'En attente',
            quantity: '50 tonnes',
            origin: 'Mine du Nord',
            date: '2024-08-20',
            quality: 'Premium'
        },
        {
            id: 2,
            lot: 'LOT-CHB-002',
            status: 'Validée',
            quantity: '75 tonnes',
            origin: 'Mine de l\'Est',
            date: '2024-08-18',
            quality: 'Standard'
        },
        {
            id: 3,
            lot: 'LOT-CHB-003',
            status: 'Expédiée',
            quantity: '100 tonnes',
            origin: 'Mine du Sud',
            date: '2024-08-15',
            quality: 'Premium'
        },
    ]);

    const handleCancel = (id) => {
        const reservation = reservations.find(r => r.id === id);
        if (reservation && reservation.status === 'En attente') {
            setReservations(prev => prev.filter(r => r.id !== id));
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'En attente': return 'status-pending';
            case 'Validée': return 'status-validated';
            case 'Expédiée': return 'status-shipped';
            case 'Annulée': return 'status-cancelled';
            default: return 'status-default';
        }
    };

    const styles = {
        container: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '2rem',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            backgroundColor: '#f8fafc',
            minHeight: '100vh'
        },
        header: {
            display: 'flex',
            alignItems: 'center',
            marginBottom: '2rem',
            padding: '1.5rem',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            background: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)'
        },
        title: {
            fontSize: '2rem',
            fontWeight: '700',
            color: 'white',
            margin: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
        },
        icon: {
            width: '2rem',
            height: '2rem',
            color: '#fbbf24'
        },
        tableContainer: {
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            border: '1px solid #e5e7eb'
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse'
        },
        thead: {
            backgroundColor: '#f9fafb',
            borderBottom: '2px solid #e5e7eb'
        },
        th: {
            padding: '1rem',
            textAlign: 'left',
            fontSize: '0.875rem',
            fontWeight: '600',
            color: '#374151',
            textTransform: 'uppercase',
            letterSpacing: '0.025em'
        },
        tbody: {
            backgroundColor: 'white'
        },
        tr: {
            borderBottom: '1px solid #f3f4f6',
            transition: 'background-color 0.2s ease'
        },
        trHover: {
            backgroundColor: '#f9fafb'
        },
        td: {
            padding: '1rem',
            color: '#374151',
            fontSize: '0.875rem'
        },
        lotCell: {
            fontWeight: '600',
            color: '#1f2937'
        },
        statusBadge: {
            display: 'inline-block',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.025em'
        },
        statusPending: {
            backgroundColor: '#fef3c7',
            color: '#92400e'
        },
        statusValidated: {
            backgroundColor: '#d1fae5',
            color: '#065f46'
        },
        statusShipped: {
            backgroundColor: '#dbeafe',
            color: '#1e40af'
        },
        statusCancelled: {
            backgroundColor: '#fee2e2',
            color: '#991b1b'
        },
        button: {
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: 'none',
            fontSize: '0.875rem',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem'
        },
        cancelBtn: {
            backgroundColor: '#dc2626',
            color: 'white'
        },
        cancelBtnHover: {
            backgroundColor: '#b91c1c'
        },
        cancelBtnDisabled: {
            backgroundColor: '#d1d5db',
            color: '#9ca3af',
            cursor: 'not-allowed'
        },
        viewBtn: {
            backgroundColor: '#3b82f6',
            color: 'white',
            marginRight: '0.5rem'
        },
        viewBtnHover: {
            backgroundColor: '#2563eb'
        },
        emptyState: {
            textAlign: 'center',
            padding: '3rem',
            color: '#6b7280'
        },
        coalIcon: {
            width: '1rem',
            height: '1rem',
            marginRight: '0.25rem',
            color: '#6b7280'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>
                    <svg style={styles.icon} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L2 7v10c0 5.55 3.84 9.69 9 11 5.16-1.31 9-5.45 9-11V7l-10-5z"/>
                    </svg>
                    Mes Réservations de Charbon
                </h1>
            </div>

            <div style={styles.tableContainer}>
                <table style={styles.table}>
                    <thead style={styles.thead}>
                    <tr>
                        <th style={styles.th}>Numéro de Lot</th>
                        <th style={styles.th}>Quantité</th>
                        <th style={styles.th}>Origine</th>
                        <th style={styles.th}>Qualité</th>
                        <th style={styles.th}>Date</th>
                        <th style={styles.th}>Statut</th>
                        <th style={styles.th}>Actions</th>
                    </tr>
                    </thead>
                    <tbody style={styles.tbody}>
                    {reservations.length === 0 ? (
                        <tr>
                            <td colSpan="7" style={styles.emptyState}>
                                <div>
                                    <svg style={{...styles.icon, margin: '0 auto 1rem'}} fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2L2 7v10c0 5.55 3.84 9.69 9 11 5.16-1.31 9-5.45 9-11V7l-10-5z"/>
                                    </svg>
                                    <p>Aucune réservation trouvée</p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        reservations.map(reservation => (
                            <tr
                                key={reservation.id}
                                style={styles.tr}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = styles.trHover.backgroundColor}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                            >
                                <td style={{...styles.td, ...styles.lotCell}}>
                                    <div style={{display: 'flex', alignItems: 'center'}}>
                                        <svg style={styles.coalIcon} fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2L2 7v10c0 5.55 3.84 9.69 9 11 5.16-1.31 9-5.45 9-11V7l-10-5z"/>
                                        </svg>
                                        {reservation.lot}
                                    </div>
                                </td>
                                <td style={styles.td}>{reservation.quantity}</td>
                                <td style={styles.td}>{reservation.origin}</td>
                                <td style={styles.td}>{reservation.quality}</td>
                                <td style={styles.td}>{new Date(reservation.date).toLocaleDateString('fr-FR')}</td>
                                <td style={styles.td}>
                                        <span style={{
                                            ...styles.statusBadge,
                                            ...(reservation.status === 'En attente' ? styles.statusPending :
                                                reservation.status === 'Validée' ? styles.statusValidated :
                                                    reservation.status === 'Expédiée' ? styles.statusShipped :
                                                        styles.statusCancelled)
                                        }}>
                                            {reservation.status}
                                        </span>
                                </td>
                                <td style={styles.td}>
                                    <div style={{display: 'flex', gap: '0.5rem'}}>
                                        <button
                                            style={{
                                                ...styles.button,
                                                ...styles.viewBtn
                                            }}
                                            onMouseEnter={(e) => e.target.style.backgroundColor = styles.viewBtnHover.backgroundColor}
                                            onMouseLeave={(e) => e.target.style.backgroundColor = styles.viewBtn.backgroundColor}
                                        >
                                            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                                            </svg>
                                            Voir
                                        </button>
                                        {reservation.status === 'En attente' ? (
                                            <button
                                                style={{
                                                    ...styles.button,
                                                    ...styles.cancelBtn
                                                }}
                                                onClick={() => handleCancel(reservation.id)}
                                                onMouseEnter={(e) => e.target.style.backgroundColor = styles.cancelBtnHover.backgroundColor}
                                                onMouseLeave={(e) => e.target.style.backgroundColor = styles.cancelBtn.backgroundColor}
                                            >
                                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                                                </svg>
                                                Annuler
                                            </button>
                                        ) : (
                                            <button
                                                style={{
                                                    ...styles.button,
                                                    ...styles.cancelBtnDisabled
                                                }}
                                                disabled
                                            >
                                                Annuler
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyReservations;