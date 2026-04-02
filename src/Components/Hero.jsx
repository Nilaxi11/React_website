import React from "react";
import { Container, Row, Col, Button, Form, Card, Badge } from "react-bootstrap";
import heroCar from "../assets/img/Hero.png"; // your car image
// import map from "../assets/img/bannermap.jpg";
import carImg from "../assets/img/car2.jpg";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaGasPump, FaCogs, FaCalendarAlt } from "react-icons/fa";
import car1 from "../assets/img/carimg1.jpg";
import car2 from "../assets/img/carimg2.jpg";
import car3 from "../assets/img/carimg3.jpg";
import car4 from "../assets/img/carimg4.jpg";
import car5 from "../assets/img/carimg5.jpg";
import car6 from "../assets/img/carimg6.jpg";

import blog1 from "../assets/img/blog1.jpg";
import blog2 from "../assets/img/blog2.jpg";
import blog3 from "../assets/img/blog3.jpg";
import blog4 from "../assets/img/blog4.jpg";

import { Link } from 'react-router-dom'


const cars = [
    {
        id: 1,
        name: "BMW X5",
        price: "$45,000",
        img: car1,
        fuel: "Petrol",
        gear: "Automatic",
        year: "2023",
    },
    {
        id: 2,
        name: "Audi A4",
        price: "$38,000",
        img: car2,
        fuel: "Diesel",
        gear: "Manual",
        year: "2022",
    },
    {
        id: 3,
        name: "Mercedes C-Class",
        price: "$50,000",
        img: car3,
        fuel: "Petrol",
        gear: "Automatic",
        year: "2023",
    },
    {
        id: 4,
        name: "Mercedes C-Class",
        price: "$50,000",
        img: car4,
        fuel: "Petrol",
        gear: "Automatic",
        year: "2023",
    },
    {
        id: 5,
        name: "Mercedes C-Class",
        price: "$50,000",
        img: car5,
        fuel: "Petrol",
        gear: "Automatic",
        year: "2023",
    },
    {
        id: 6,
        name: "Mercedes C-Class",
        price: "$50,000",
        img: car6,
        fuel: "Petrol",
        gear: "Automatic",
        year: "2023",
    }
];



function Hero() {
    return (
        <>
            {/* HERO SECTION Start */}
            <section className="hero">
                <div className="hero-section">
                    <Container>
                        <Row >

                            {/* LEFT TEXT */}
                            <Col lg={6} md={12} className="hero-text-area">
                                <h1 className="fw-normal" style={{ fontSize: '70px', color: '#363636' }}>
                                    Find What Are <br /> You Looking For
                                </h1>

                                <p className="fw-normal" style={{ fontSize: '30px', color: '#DB2D2E' }}>
                                    Over 4000 Latest Cars In Cardealer
                                </p>

                                <p className="desc fs-6">
                                    Car Dealer is the most enticing, creative, modern and <br /> multipurpose auto dealer Premium WordPress Theme.
                                </p>

                                <Button variant="dark" className="px-3 py-2 rounded-0" style={{ backgroundColor: '#363636' }}>More Information</Button>

                            </Col>
                            {/* RIGHT IMAGE */}
                            <Col lg={6} md={12} className="text-center">
                                {/* <img src={map} alt="" className="hero-map"/> */}
                                <img src={heroCar} alt="car" className="hero-car" />
                            </Col>

                        </Row>
                    </Container>
                </div>

                {/* SEARCH BAR */}
                {/* <div className="search-bar d-flex align-items-end">
                    <Container>
                        <Row className="align-items-center gap-3">

                            <Col lg={2} md={12} className="text-white fw-bold mb-2">
                                I Want To Buy
                            </Col>

                            <Col lg={2} md={6} sm={6}>
                                <Form.Select>
                                    <option className="opt">Year</option>
                                    <option className="opt">2016</option>
                                    <option className="opt">2017</option>
                                    <option className="opt">2018</option>
                                    <option className="opt">2019</option>
                                    <option className="opt">2020</option>
                                </Form.Select>
                            </Col>

                            <Col lg={2} md={6} sm={6}>
                                <Form.Select>
                                    <option>Make</option>
                                    <option>BMW</option>
                                    <option>Honda</option>
                                    <option>Hyundai</option>
                                    <option>Nissan</option>
                                    <option>Mercedes Benz</option>
                                </Form.Select>
                            </Col>

                            <Col lg={2} md={6} sm={6}>
                                <Form.Select>
                                    <option>Model</option>
                                    <option>3-series</option>
                                    <option>Carrera</option>
                                    <option>GT-R</option>
                                    <option>Cayenne</option>
                                    <option>Mazda6</option>
                                    <option>Macan</option>
                                </Form.Select>
                            </Col>

                            <Col lg={2} md={6} sm={6}>
                                <Form.Select>
                                    <option>Location</option>
                                    <option value="">USA</option>
                                    <option value="">UK</option>
                                    <option value="">Russia</option>
                                </Form.Select>
                            </Col>

                            <Col lg={2} md={12}>
                                <Button variant="dark" className="w-100">
                                    Search Inventory
                                </Button>
                            </Col>

                        </Row>
                    </Container>
                </div> */}
            </section>
            {/* HERO SECTION end*/}

            {/* start */}
            <Container className="ptb-200">
                <Row className="g-4 ">

                    {/* LEFT IMAGE */}
                    <Col lg={6}>
                        <Card className="border-0 shadow-sm">
                            <Card.Img src={carImg} className="position-relative" alt="car-img"/>

                            {/* Overlay Text */}
                            <Card.ImgOverlay className="d-flex align-items-end">
                                <div className="bg-dark text-white position-absolute top-50 end-0" style={{ padding: '60px 40px', transform: 'translatex(60px)' }}>
                                    <h6 className="mb-0 fs-3">
                                        We Create Health <br /> Programs For <br />  Everyone
                                    </h6>
                                </div>
                            </Card.ImgOverlay>

                        </Card>
                    </Col>

                    {/* RIGHT CONTENT */}
                    <Col lg={6} className="pl-100">

                        <h3 className="fw-bold mb-3" style={{ fontSize: '48px' }}>
                            Best Solution <br /> Provides  Electric <br /> Vehicle
                        </h3>

                        <p className="text-muted">
                            Car Dealer is the most enticing, creative, modern and multipurpose auto dealer Premium WordPress Theme. Suitable for any car dealer websites, business or corporate websites.
                        </p>

                        {/* FEATURES */}
                        <Row className="my-4">
                            <Col xs={6}>
                                <p className="bg-light p-3">✔ Online Appointment</p>
                            </Col>
                            <Col xs={6}>
                                <p className="bg-light p-3">✔ Auto Rent Services</p>
                            </Col>
                        </Row>

                        <p className="text-muted">We provide everything you need to build an Amazing dealership website developed especially for car sellers, dealers or auto motor retailers.</p>
                        {/* BUTTON */}
                        <Link to="/service"><Button variant="danger" className="py-3 px-5 rounded-0 mt-5">Our Services</Button>
                        </Link>
                    </Col>

                </Row>
            </Container>
            {/* end */}

            {/* start */}
            <Container className="ptb-100">

                {/* TITLE */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Featured Vehicles</h2>
                    <p className="text-muted">Explore our latest cars</p>
                </div>

                <Row className="g-4">

                    {cars.map((car) => (
                        <Col lg={4} md={6} key={car.id}>

                            <Card className="border-0 shadow-sm h-100 car-card">

                                {/* IMAGE */}
                                <div className="position-relative overflow-hidden">
                                    <Card.Img src={car.img} className="car-img" alt="carimg"/>

                                    {/* PRICE */}
                                    <Badge bg="danger" className="position-absolute top-0 start-0 m-2">
                                        {car.price}
                                    </Badge>
                                </div>

                                {/* BODY */}
                                <Card.Body>

                                    <Card.Title className="fw-bold">
                                        {car.name}
                                    </Card.Title>

                                    {/* ICON DETAILS */}
                                    <div className="d-flex justify-content-between text-muted small mt-3">

                                        <span><FaGasPump /> {car.fuel}</span>
                                        <span><FaCogs /> {car.gear}</span>
                                        <span><FaCalendarAlt /> {car.year}</span>

                                    </div>

                                </Card.Body>

                            </Card>

                        </Col>
                    ))}

                </Row>

            </Container>
            {/* end */}

            {/* blog start */}
            <Container className="pb-100">

                {/* TITLE */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold" style={{ fontSize: '48px' }}>Our Recent News & Articles</h2>
                    <p className="text-muted">Car Dealer is the most enticing, creative, modern and multipurpose auto dealer Premium WordPress  <br />
                        Theme. Suitable for any car dealer websites, business or corporate websites.</p>
                </div>

                <Row className="g-4">

                    {/* 🔥 LEFT BIG CARD */}
                    <Col lg={6}>
                        <Card className="border-0 shadow-sm h-100 blog-card">

                            <div className="position-relative overflow-hidden">
                                <Card.Img src={blog1} className="blog-img" alt="blogimg"/>

                                <Badge bg="danger" className="position-absolute top-0 start-0 m-3">
                                    Aug 10, 2023
                                </Badge>
                            </div>

                            <Card.Body>
                                <Card.Title className="fw-bold fs-4">
                                    Seven Must-Have Features in Modern Cars
                                </Card.Title>

                                <p className="text-muted">
                                    You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scrooge some different futures as you no</p>

                                <Link to="/blog" className="text-decoration-none"><p className="text-danger ">Read More <span className="px-2"><FaArrowRightLong /></span></p></Link>
                            </Card.Body>

                        </Card>
                    </Col>

                    {/* 🔥 RIGHT SIDE (3 SMALL CARDS) */}
                    <Col lg={6}>
                        <Row className="g-4">

                            {[blog2, blog3, blog4].map((img, index) => (
                                <Col md={12} key={index}>
                                    <Card className="border-0 shadow-sm blog-card">

                                        <Row className="g-0 align-items-center">

                                            {/* IMAGE */}
                                            <Col xs={4}>
                                                <Card.Img src={img} className="small-blog-img" style={{ height: '150px' }} alt="blog"/>
                                            </Col>

                                            {/* TEXT */}
                                            <Col xs={8}>
                                                <Card.Body>
                                                    <Badge bg="danger" className="mb-2">
                                                        Sep {index + 5}, 2023
                                                    </Badge>

                                                    <Card.Title className="fs-6 fw-bold mb-1">
                                                        Top electric cars in 2024
                                                    </Card.Title>

                                                    <p className="text-muted small mb-0">
                                                        Quick insights about latest trends.
                                                    </p>
                                                    <Link to="/blog" className="text-decoration-none"><p className="text-danger ">Read More <span className="px-2"><FaArrowRightLong /></span></p></Link>

                                                </Card.Body>
                                            </Col>

                                        </Row>

                                    </Card>
                                </Col>
                            ))}

                        </Row>
                    </Col>

                </Row>
            </Container>
            {/* blog end */}

            {/* newsletter */}

        </>
    );
}

export default Hero;