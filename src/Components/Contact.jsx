import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import { PiCaretDoubleRight } from "react-icons/pi";
import pageImg from "../assets/img/page.jpg";
function Contact() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let newErrors = {};

        if (!form.name) newErrors.name = "Name is required";
        if (!form.email) newErrors.email = "Email is required";
        if (!form.message) newErrors.message = "Message is required";

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            alert("Message Sent ✅");
        }
    };

    return (
        <>
            <Container fluid className="p-0 position-relative">
                <img
                    src={pageImg}
                    alt="page img"
                    className="w-100"
                    style={{ height: "350px", objectFit: "cover", filter: "brightness(40%)" }}
                />

                <div className="position-absolute bottom-0 start-0 translate-middle-y text-white ps-5">
                    <h1 className="fw-bold">Contact</h1>
                    <p className="small">Home <PiCaretDoubleRight /> <span className="text-danger">Contact</span></p>
                </div>
            </Container>

            <Container className="py-5 text-center">

                {/* HEADING */}
                <p className="text-danger fw-bold">We’d Love to Hear From You</p>
                <h2 className="fw-bold mb-5">Let's Get in Touch!</h2>

                {/* 4 BOXES */}
                <Row className="g-4 mb-5">

                    <Col md={3}>
                        <div className="info-box text-center">
                            <FaMapMarkerAlt className="icon" />
                            <h6>Address</h6>
                            <p>1635 Franklin Street, Montgomery</p>
                        </div>
                    </Col>

                    <Col md={3}>
                        <div className="info-box text-center">
                            <FaPhoneAlt className="icon" />
                            <h6>Phone</h6>
                            <p>(007) 123 456 7890</p>
                        </div>
                    </Col>

                    <Col md={3}>
                        <div className="info-box text-center">
                            <FaEnvelope className="icon" />
                            <h6>Email</h6>
                            <p>support@example.com</p>
                        </div>
                    </Col>

                    <Col md={3}>
                        <div className="info-box text-center">
                            <FaClock className="icon" />
                            <h6>Working Hours</h6>
                            <p>Mon - Sat: 10AM - 6PM</p>
                        </div>
                    </Col>

                </Row>

                {/* FORM + INFO */}
                <Row className="justify-content-center">
                    <Col lg={10} xl={8}>
                        <div className="contact-box p-5">

                            <h4 className="fw-bold mb-4 text-center">Send Us a Message</h4>

                            <Form onSubmit={handleSubmit}>
                                <Row className="g-3">

                                    <Col md={6}>
                                        <Form.Control
                                            name="name"
                                            placeholder="Your Name"
                                            onChange={handleChange}
                                        />
                                        {errors.name && <small className="text-danger">{errors.name}</small>}
                                    </Col>

                                    <Col md={6}>
                                        <Form.Control
                                            name="email"
                                            placeholder="Your Email"
                                            onChange={handleChange}
                                        />
                                        {errors.email && <small className="text-danger">{errors.email}</small>}
                                    </Col>

                                    <Col md={6}>
                                        <Form.Control
                                            name="phone"
                                            placeholder="Phone Number"
                                            onChange={handleChange}
                                        />
                                    </Col>

                                    <Col md={6}>
                                        <Form.Control
                                            name="subject"
                                            placeholder="Subject"
                                            onChange={handleChange}
                                        />
                                    </Col>

                                    <Col md={12}>
                                        <Form.Control
                                            as="textarea"
                                            rows={5}
                                            name="message"
                                            placeholder="Message"
                                            onChange={handleChange}
                                        />
                                        {errors.message && <small className="text-danger">{errors.message}</small>}
                                    </Col>

                                    <Col md={12} className="text-center">
                                        <Button type="submit" variant="danger" className="px-5 py-3">
                                            Send Message
                                        </Button>
                                    </Col>

                                </Row>
                            </Form>

                        </div>
                    </Col>
                </Row>
            </Container>

            {/* MAP */}
            <div className="map-section">
                <iframe
                    title="map"
                    src="https://maps.google.com/maps?q=Ahmedabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="400"
                ></iframe>
            </div>
        </>
    );
}

export default Contact;