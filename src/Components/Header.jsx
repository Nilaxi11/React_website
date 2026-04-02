import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { FaUser } from "react-icons/fa";

function Header() {
    return (
        <Navbar expand="lg" className="py-3 bg-white sticky-top">
            <Container>

                <Navbar.Brand href="#">
                    <img
                        src="https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/logo-dark.7d1208277fb12f5832ff.png"
                        alt="logo"
                        height="36"
                    />
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                    <Nav>
                        <Nav.Link as={Link} to="/" className="mx-2 text-black">Home</Nav.Link>
                        <Nav.Link as={Link} to="/about" className="mx-2 text-black">About Us</Nav.Link>
                        <Nav.Link as={Link} to="/service" className="mx-2 text-black">Services</Nav.Link>
                        <Nav.Link as={Link} to="/blog" className="mx-2 text-black">Blog</Nav.Link>
                        <Nav.Link as={Link} to="/carlisting" className="mx-2 text-black">Car Listing</Nav.Link>
                        <Nav.Link as={Link} to="/contact" className="mx-2 text-black">Contact</Nav.Link>
                    </Nav>

                    {/*  LOGIN PAGE LINK */}
                    <Link to="/login">
                        <span className="mx-3 text-black">
                            <FaUser />
                        </span>
                    </Link>

                    <Link to="/Addcar">
                        <Button variant="danger" className='mx-3 px-4'>
                            Add Car
                        </Button>
                    </Link>

                </Navbar.Collapse>

            </Container>
        </Navbar>
    )
}

export default Header;