import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './ModifyProfile.css';

function ModifyProfile() {
    return (
        <div className="modify-profile-container">
            <h2 className="form-title">Modifier Mon Profil</h2>
            <Form className="modify-profile-form">
                <Form.Group className="mb-3" controlId="formNom">
                    <Form.Label>Nom</Form.Label>
                    <Form.Control type="text" placeholder="Entrez votre nom" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPrenom">
                    <Form.Label>Prénom</Form.Label>
                    <Form.Control type="text" placeholder="Entrez votre prénom" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formCIN">
                    <Form.Label>CIN</Form.Label>
                    <Form.Control type="text" placeholder="Entrez votre CIN" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Entrez votre email" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formTelephone">
                    <Form.Label>Téléphone</Form.Label>
                    <Form.Control type="tel" placeholder="Entrez votre numéro" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formAdresse">
                    <Form.Label>Adresse</Form.Label>
                    <Form.Control type="text" placeholder="Entrez votre adresse" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formNomCooperative">
                    <Form.Label>Nom de la Coopérative</Form.Label>
                    <Form.Control type="text" placeholder="Entrez le nom" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formDateInscription">
                    <Form.Label>Date d’inscription</Form.Label>
                    <Form.Control type="date" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formStatus">
                    <Form.Label>Status</Form.Label>
                    <Form.Control type="text" placeholder="Status" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPassword">
                    <Form.Label>Mot de passe</Form.Label>
                    <Form.Control type="password" placeholder="Mot de passe" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicCheckbox">
                    <Form.Check type="checkbox" label="Je confirme les informations" />
                </Form.Group>

                <div className="button-wrapper">
                    <Button variant="primary" type="submit" className="submit-btn">
                        Enregistrer
                    </Button>
                </div>
            </Form>
        </div>
    );
}

export default ModifyProfile;
