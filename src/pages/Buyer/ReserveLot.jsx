import React, { useState } from 'react';
import {
    Package,
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    FileText,
    Shield,
    AlertCircle,
    CheckCircle,
    Building2,
    CreditCard,
    Calculator,
    Clock,
    Truck,
    Send
} from 'lucide-react';
import './ReserveLot.css';

const ReserveLot = () => {
    const [formData, setFormData] = useState({
        lotId: '',
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        address: '',
        quantity: '',
        deliveryDate: '',
        paymentMethod: 'virement',
        specialRequests: '',
        acceptTerms: false,
        urgentDelivery: false
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    // Lots disponibles pour la sélection
    const availableLots = [
        {
            id: 'CH001',
            name: 'Lot Anthracite Premium - Zone A1',
            type: 'Anthracite',
            quantity: '25T',
            price: 600,
            location: 'Mine Hassi Blal'
        },
        {
            id: 'CH002',
            name: 'Lot Charbon Bitumineux - Zone B3',
            type: 'Bitumineux',
            quantity: '40T',
            price: 550,
            location: 'Carrière Touissit'
        },
        {
            id: 'CH003',
            name: 'Lot Lignite - Zone C2',
            type: 'Lignite',
            quantity: '18T',
            price: 472,
            location: 'Site Ain Beni Mathar'
        },
        {
            id: 'CH004',
            name: 'Lot Anthracite Spécial - Zone A2',
            type: 'Anthracite',
            quantity: '30T',
            price: 650,
            location: 'Mine Oued Amelil'
        }
    ];

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // Effacer l'erreur quand l'utilisateur commence à taper
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.lotId) newErrors.lotId = 'Veuillez sélectionner un lot';
        if (!formData.companyName) newErrors.companyName = 'Le nom de l\'entreprise est requis';
        if (!formData.contactName) newErrors.contactName = 'Le nom du contact est requis';
        if (!formData.email) newErrors.email = 'L\'email est requis';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Format d\'email invalide';
        if (!formData.phone) newErrors.phone = 'Le téléphone est requis';
        if (!formData.address) newErrors.address = 'L\'adresse est requise';
        if (!formData.quantity) newErrors.quantity = 'La quantité est requise';
        else if (formData.quantity <= 0) newErrors.quantity = 'La quantité doit être positive';
        if (!formData.deliveryDate) newErrors.deliveryDate = 'La date de livraison est requise';
        if (!formData.acceptTerms) newErrors.acceptTerms = 'Vous devez accepter les conditions';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        // Simulation d'envoi
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            setSubmitSuccess(true);

            // Reset form après succès
            setTimeout(() => {
                setFormData({
                    lotId: '',
                    companyName: '',
                    contactName: '',
                    email: '',
                    phone: '',
                    address: '',
                    quantity: '',
                    deliveryDate: '',
                    paymentMethod: 'virement',
                    specialRequests: '',
                    acceptTerms: false,
                    urgentDelivery: false
                });
                setSubmitSuccess(false);
            }, 3000);
        } catch (error) {
            console.error('Erreur lors de l\'envoi:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const calculateTotal = () => {
        const selectedLot = availableLots.find(lot => lot.id === formData.lotId);
        const quantity = parseFloat(formData.quantity) || 0;
        const basePrice = selectedLot ? selectedLot.price * quantity : 0;
        const urgentFee = formData.urgentDelivery ? basePrice * 0.1 : 0;
        return basePrice + urgentFee;
    };

    const getSelectedLot = () => {
        return availableLots.find(lot => lot.id === formData.lotId);
    };

    if (submitSuccess) {
        return (
            <div className="reserve-success">
                <div className="success-container">
                    <div className="success-icon">
                        <CheckCircle className="check-icon" />
                    </div>
                    <h2 className="success-title">Réservation Envoyée avec Succès!</h2>
                    <p className="success-message">
                        Votre demande de réservation pour le lot <strong>#{formData.lotId}</strong> a été transmise.
                        Notre équipe vous contactera sous 24h pour confirmer les détails.
                    </p>
                    <div className="success-details">
                        <div className="detail-item">
                            <span className="detail-label">Numéro de référence:</span>
                            <span className="detail-value">REQ-{Date.now().toString().slice(-6)}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Quantité demandée:</span>
                            <span className="detail-value">{formData.quantity}T</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Montant estimé:</span>
                            <span className="detail-value">{calculateTotal().toLocaleString()} MAD</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="reserve-lot">
            <div className="reserve-container">
                {/* Header */}
                <div className="reserve-content">
                    {/* Formulaire */}
                    <div className="reservation-form">
                        <form onSubmit={handleSubmit} className="form">
                            {/* Sélection du lot */}
                            <div className="form-section">
                                <div className="section-header">
                                    <Package className="section-icon" />
                                    <h3>Sélection du Lot</h3>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">
                                        Lot disponible <span className="required">*</span>
                                    </label>
                                    <select
                                        name="lotId"
                                        value={formData.lotId}
                                        onChange={handleInputChange}
                                        className={`form-select ${errors.lotId ? 'error' : ''}`}
                                    >
                                        <option value="">Sélectionnez un lot...</option>
                                        {availableLots.map(lot => (
                                            <option key={lot.id} value={lot.id}>
                                                #{lot.id} - {lot.name} ({lot.quantity} disponible - {lot.price} MAD/T)
                                            </option>
                                        ))}
                                    </select>
                                    {errors.lotId && <span className="error-message">{errors.lotId}</span>}
                                </div>

                                {getSelectedLot() && (
                                    <div className="lot-details">
                                        <div className="lot-info-card">
                                            <h4>Détails du lot sélectionné</h4>
                                            <div className="lot-specs">
                                                <div className="spec-item">
                                                    <span className="spec-label">Type:</span>
                                                    <span className="spec-value">{getSelectedLot().type}</span>
                                                </div>
                                                <div className="spec-item">
                                                    <span className="spec-label">Disponible:</span>
                                                    <span className="spec-value">{getSelectedLot().quantity}</span>
                                                </div>
                                                <div className="spec-item">
                                                    <span className="spec-label">Prix unitaire:</span>
                                                    <span className="spec-value">{getSelectedLot().price} MAD/T</span>
                                                </div>
                                                <div className="spec-item">
                                                    <span className="spec-label">Site:</span>
                                                    <span className="spec-value">{getSelectedLot().location}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Informations entreprise */}
                            <div className="form-section">
                                <div className="section-header">
                                    <Building2 className="section-icon" />
                                    <h3>Informations Entreprise</h3>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">
                                            Nom de l'entreprise <span className="required">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="companyName"
                                            value={formData.companyName}
                                            onChange={handleInputChange}
                                            className={`form-input ${errors.companyName ? 'error' : ''}`}
                                            placeholder="Ex: Société Industrielle Casablanca"
                                        />
                                        {errors.companyName && <span className="error-message">{errors.companyName}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">
                                            Nom du contact <span className="required">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="contactName"
                                            value={formData.contactName}
                                            onChange={handleInputChange}
                                            className={`form-input ${errors.contactName ? 'error' : ''}`}
                                            placeholder="Ex: Ahmed Benali"
                                        />
                                        {errors.contactName && <span className="error-message">{errors.contactName}</span>}
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">
                                            Email professionnel <span className="required">*</span>
                                        </label>
                                        <div className="input-with-icon">
                                            <Mail className="input-icon" />
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className={`form-input ${errors.email ? 'error' : ''}`}
                                                placeholder="contact@entreprise.ma"
                                            />
                                        </div>
                                        {errors.email && <span className="error-message">{errors.email}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">
                                            Téléphone <span className="required">*</span>
                                        </label>
                                        <div className="input-with-icon">
                                            <Phone className="input-icon" />
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className={`form-input ${errors.phone ? 'error' : ''}`}
                                                placeholder="+212 6 XX XX XX XX"
                                            />
                                        </div>
                                        {errors.phone && <span className="error-message">{errors.phone}</span>}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">
                                        Adresse complète <span className="required">*</span>
                                    </label>
                                    <div className="input-with-icon">
                                        <MapPin className="input-icon" />
                                        <textarea
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            className={`form-textarea ${errors.address ? 'error' : ''}`}
                                            placeholder="Adresse complète de livraison..."
                                            rows="3"
                                        />
                                    </div>
                                    {errors.address && <span className="error-message">{errors.address}</span>}
                                </div>
                            </div>

                            {/* Détails de la commande */}
                            <div className="form-section">
                                <div className="section-header">
                                    <Calculator className="section-icon" />
                                    <h3>Détails de la Commande</h3>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">
                                            Quantité souhaitée (tonnes) <span className="required">*</span>
                                        </label>
                                        <input
                                            type="number"
                                            name="quantity"
                                            value={formData.quantity}
                                            onChange={handleInputChange}
                                            className={`form-input ${errors.quantity ? 'error' : ''}`}
                                            placeholder="Ex: 10"
                                            min="0.1"
                                            step="0.1"
                                        />
                                        {errors.quantity && <span className="error-message">{errors.quantity}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">
                                            Date de livraison souhaitée <span className="required">*</span>
                                        </label>
                                        <div className="input-with-icon">
                                            <Calendar className="input-icon" />
                                            <input
                                                type="date"
                                                name="deliveryDate"
                                                value={formData.deliveryDate}
                                                onChange={handleInputChange}
                                                className={`form-input ${errors.deliveryDate ? 'error' : ''}`}
                                                min={new Date().toISOString().split('T')[0]}
                                            />
                                        </div>
                                        {errors.deliveryDate && <span className="error-message">{errors.deliveryDate}</span>}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Méthode de paiement préférée</label>
                                    <select
                                        name="paymentMethod"
                                        value={formData.paymentMethod}
                                        onChange={handleInputChange}
                                        className="form-select"
                                    >
                                        <option value="virement">Virement bancaire</option>
                                        <option value="cheque">Chèque</option>
                                        <option value="especes">Espèces</option>
                                        <option value="credit">Crédit (30 jours)</option>
                                    </select>
                                </div>

                                <div className="checkbox-group">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            name="urgentDelivery"
                                            checked={formData.urgentDelivery}
                                            onChange={handleInputChange}
                                            className="checkbox-input"
                                        />
                                        <span className="checkbox-text">
                                            Livraison urgente (+10% de frais)
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* Demandes spéciales */}
                            <div className="form-section">
                                <div className="section-header">
                                    <FileText className="section-icon" />
                                    <h3>Demandes Spéciales</h3>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Instructions particulières</label>
                                    <textarea
                                        name="specialRequests"
                                        value={formData.specialRequests}
                                        onChange={handleInputChange}
                                        className="form-textarea"
                                        placeholder="Précisez toute instruction particulière pour la livraison, conditionnement spécial, etc."
                                        rows="4"
                                    />
                                </div>
                            </div>

                            {/* Résumé et validation */}
                            <div className="form-section">
                                <div className="section-header">
                                    <CreditCard className="section-icon" />
                                    <h3>Résumé de la Commande</h3>
                                </div>

                                {formData.lotId && formData.quantity && (
                                    <div className="order-summary">
                                        <div className="summary-item">
                                            <span className="summary-label">Lot sélectionné:</span>
                                            <span className="summary-value">#{formData.lotId}</span>
                                        </div>
                                        <div className="summary-item">
                                            <span className="summary-label">Quantité:</span>
                                            <span className="summary-value">{formData.quantity}T</span>
                                        </div>
                                        <div className="summary-item">
                                            <span className="summary-label">Prix unitaire:</span>
                                            <span className="summary-value">
                                                {getSelectedLot()?.price || 0} MAD/T
                                            </span>
                                        </div>
                                        {formData.urgentDelivery && (
                                            <div className="summary-item urgent">
                                                <span className="summary-label">Frais urgence (10%):</span>
                                                <span className="summary-value">
                                                    {(calculateTotal() - (getSelectedLot()?.price || 0) * parseFloat(formData.quantity || 0)).toLocaleString()} MAD
                                                </span>
                                            </div>
                                        )}
                                        <div className="summary-total">
                                            <span className="total-label">Total estimé:</span>
                                            <span className="total-value">
                                                {calculateTotal().toLocaleString()} MAD
                                            </span>
                                        </div>
                                    </div>
                                )}

                                <div className="terms-section">
                                    <label className="checkbox-label terms-label">
                                        <input
                                            type="checkbox"
                                            name="acceptTerms"
                                            checked={formData.acceptTerms}
                                            onChange={handleInputChange}
                                            className={`checkbox-input ${errors.acceptTerms ? 'error' : ''}`}
                                        />
                                        <span className="checkbox-text">
                                            J'accepte les <a href="#" className="terms-link">conditions générales</a> et
                                            la <a href="#" className="terms-link">politique de confidentialité</a>
                                        </span>
                                    </label>
                                    {errors.acceptTerms && <span className="error-message">{errors.acceptTerms}</span>}
                                </div>
                            </div>

                            {/* Bouton de soumission */}
                            <div className="submit-section">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Clock className="button-icon spinning" />
                                            Envoi en cours...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="button-icon" />
                                            Envoyer la Demande de Réservation
                                        </>
                                    )}
                                </button>

                                <div className="security-note">
                                    <AlertCircle className="security-icon" />
                                    <span>
                                        Cette demande sera traitée dans les 24h.
                                        Vous recevrez une confirmation par email.
                                    </span>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReserveLot;