import React from 'react';
import './BuyerDashboard.css';
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';

const BuyerDashboard = () => {
    const stats = {
        totalLots: 25,
        lotsDisponibles: 18,
        lotsReserves: 5,
        ventesValidees: 12,
    };

    const userEmail = localStorage.getItem("userEmail");

    const pieData = [
        { name: 'Lots Disponibles', value: stats.lotsDisponibles },
        { name: 'Lots Réservés', value: stats.lotsReserves },
        { name: 'Ventes Validées', value: stats.ventesValidees },
    ];

    const COLORS = ['#4CAF50', '#FF9800', '#2196F3'];

    const barData = [
        { mois: 'Jan', ventes: 3, reservations: 1 },
        { mois: 'Fév', ventes: 5, reservations: 2 },
        { mois: 'Mar', ventes: 4, reservations: 3 },
        { mois: 'Avr', ventes: 6, reservations: 4 },
    ];

    return (
        <div className="buyer-dashboard-wrapper">
            <h2 className="welcome-text">Bienvenue !</h2>
            {userEmail && <p className="user-email">Connecté avec : {userEmail}</p>}

            <div className="buyer-dashboard">
                <h1 className="dashboard-title">Tableau de bord - Acheteur</h1>

                {/* Stat cards */}
                <div className="stats-container">
                    <div className="stat-card green">
                        <h3>{stats.totalLots}</h3>
                        <p>Total des lots disponibles</p>
                    </div>
                    <div className="stat-card blue">
                        <h3>{stats.lotsDisponibles}</h3>
                        <p>Lots en vente</p>
                    </div>
                    <div className="stat-card orange">
                        <h3>{stats.lotsReserves}</h3>
                        <p>Mes réservations</p>
                    </div>
                    <div className="stat-card purple">
                        <h3>{stats.ventesValidees}</h3>
                        <p>Ventes validées</p>
                    </div>
                </div>

                {/* Charts */}
                <div className="charts-container">
                    <div className="chart-card">
                        <h4>Répartition des Lots</h4>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={90}
                                    label
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="chart-card">
                        <h4>Évolution des ventes et réservations</h4>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={barData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="mois" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="ventes" fill="#4CAF50" />
                                <Bar dataKey="reservations" fill="#FF9800" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BuyerDashboard;
