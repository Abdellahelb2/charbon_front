import React from 'react';
import './Profile.css';
import {
    User, Mail, Phone, MapPin, Handshake, Calendar, FileText, IdCard,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
    const clientData = {
        nom: 'Mohammed',
        prenom: 'Lalami',
        CIN: 'AQ568446',
        email: 'vous@exemple.com',
        telephone: '+2126989545',
        adresse: '123 hayKarimaw Rabat ',
        Nom_Cooperative: 'Asala',
        dateInscription: '2023-03-15',
        Status: 'Client privilégié depuis 2 ans.'
    };

    const InfoField = ({ label, value, icon: Icon }) => (
        <div className="info-field">
            <Icon className="icon" />
            <div className="info-content">
                <label className="info-label">{label}</label>
                <p className="info-text">{value}</p>
            </div>

        </div>
    );

    return (
        <div className="main-content">
            <div className="profile-grid">
                <div className="profile-card">
                    <div className="profile-card__header">
                        <div className="avatar-section">
                            <User className="avatar-icon" />
                        </div>
                        <h2>{clientData.prenom} {clientData.nom}</h2>
                        <p className="job-title">Ingenieur</p>
                        <p className="company">{clientData.Nom_Cooperative}</p>

                        <Link to="/ModifyProfile">
                            <button>Modifier Mon Profile</button>
                        </Link>
                    </div>

                </div>

                <div className="details-card">
                    <h3>Informations Détaillées</h3>
                    <div className="info-list">
                        <InfoField label="Nom" value={clientData.nom} icon={User} />
                        <InfoField label="Prénom" value={clientData.prenom} icon={User} />
                        <InfoField label="CIN" value={clientData.CIN} icon={IdCard} />
                        <InfoField label="Email" value={clientData.email} icon={Mail} />
                        <InfoField label="Téléphone" value={clientData.telephone} icon={Phone} />
                        <InfoField label="Adresse" value={clientData.adresse} icon={MapPin} />
                        <InfoField label="Nom Coopérative" value={clientData.Nom_Cooperative} icon={Handshake} />
                        <InfoField label="Date d'inscription" value={new Date(clientData.dateInscription).toLocaleDateString('fr-FR')} icon={Calendar} />
                        <InfoField label="Status" value={clientData.Status} icon={FileText} />
                    </div>
                </div>
            </div>

        </div>

    );
};

export default Profile;
