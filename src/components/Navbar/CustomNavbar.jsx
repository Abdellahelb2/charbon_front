import React from 'react';
import {Navbar, Container, Nav, NavDropdown} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import './CustomNavbar.css';

export default function CustomNavbar() {
    const navigate = useNavigate();
    const userEmail = localStorage.getItem("userEmail");

    const handleLogout = () => {
        localStorage.removeItem("userEmail");
        navigate("/LoginPage");
    };

    return (
        <Navbar expand="lg" className="custom-navbar">
            <Container>
                <Navbar.Brand href="/" className="logo">Coal-Trace</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/Profile">Accueil</Nav.Link>
                        <NavDropdown title="Espace Acheteur" id="buyer-nav-dropdown">
                            <NavDropdown.Item as={Link} to="/BuyerDashboard">Dashboard</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/SalesList">Annonces</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/ReserveLot">Réserver un Lot</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/MyReservations">Mes Réservations</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/DownloadDocument">Documents</NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link as={Link} to="/Annonces">Annonces</Nav.Link>
                        <Nav.Link as={Link} to="/About">À propos</Nav.Link>
                        {!userEmail && (
                            <Nav.Link as={Link} to="/RegisterAcheteur">Inscription (acheteur)</Nav.Link>
                        )}
                    </Nav>

                    <div className="connexion">
                        {userEmail ? (
                                <Nav.Link className="connexion" onClick={handleLogout}>Déconnexion</Nav.Link>
                        ) : (
                            <Nav.Link as={Link} to="/LoginPage">Connexion</Nav.Link>
                        )}
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
