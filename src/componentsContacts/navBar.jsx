import React, { useEffect, useState } from 'react';
import { Navbar, Container, Button } from 'react-bootstrap';
import logo from '../logo.svg';

export default function AppNavbar({ dark, toggleDark }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Navbar bg={dark ? 'dark' : 'light'} variant={dark ? 'dark' : 'light'} className={scrolled ? 'scrolled' : ''} expand="lg">
      <Container fluid>
        <Navbar.Brand href="#">
          <img src={logo} alt="Logo" width="30" height="30" className="d-inline-block align-top me-2" />
          Mis Contactos
        </Navbar.Brand>
        <Button variant={dark ? 'outline-light' : 'outline-dark'} onClick={toggleDark} className="me-2">
          {dark ? 'Modo Claro' : 'Modo Oscuro'}
        </Button>
      </Container>
    </Navbar>
  );
}