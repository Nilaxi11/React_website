import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { PiCaretDoubleRight } from "react-icons/pi";
import carImg from "../assets/img/car2.jpg";
import pageImg from "../assets/img/page.jpg";
import mechanicImg from "../assets/img/mechanic.jpg";
import carlogo1 from "../assets/img/carlogo1.jpg"
import carlogo2 from "../assets/img/carlogo2.jpg"
import carlogo3 from "../assets/img/carlogo3.jpg"
import carlogo4 from "../assets/img/carlogo4.jpg"
import carlogo5 from "../assets/img/carlogo5.jpg"
import carlogo6 from "../assets/img/carlogo6.jpg"

import profile1 from "../assets/img/profile1.jpg"
import profile2 from "../assets/img/profile2.jpg"
import profile3 from "../assets/img/profile3.jpg"
function About() {
  return (
    <>
      {/* HERO SECTION */}
      <Container fluid className="p-0 position-relative">
        <img
          src={pageImg}
          alt=""
          className="w-100"
          style={{ height: "350px", objectFit: "cover", filter: "brightness(40%)" }}
        />

        <div className="position-absolute bottom-0 start-0 translate-middle-y text-white ps-5">
          <h1 className="fw-bold">About</h1>
          <p className="small">Home <PiCaretDoubleRight /> <span className="text-danger">About Us</span></p>
        </div>
      </Container>

      {/* ABOUT SECTION */}
      <Container className="ptb-100">
        <Row className="g-4 ">

          {/* LEFT IMAGE */}
          <Col lg={6}>
            <Card className="border-0 shadow-sm">
              <Card.Img src={carImg} className="position-relative" alt=""/>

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
            <Button variant="danger" className="py-3 px-5 rounded-0 mt-5">Our Services</Button>

          </Col>

        </Row>
      </Container>

      {/* PARTNERS */}
      <Container className="text-center py-4">
        <p className="text-muted small">OUR PARTNERS & SUPPORTERS</p>

        <Row className="g-3 justify-content-center">

          <Col xs={6} sm={4} md={3} lg={2}>
            <div className="border p-2 bg-light h-100 d-flex align-items-center justify-content-center">
              <img src={carlogo1} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt=""/>
            </div>
          </Col>

          <Col xs={6} sm={4} md={3} lg={2}>
            <div className="border p-2 bg-light h-100 d-flex align-items-center justify-content-center">
              <img src={carlogo2} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt=""/>
            </div>
          </Col>

          <Col xs={6} sm={4} md={3} lg={2}>
            <div className="border p-2 bg-light h-100 d-flex align-items-center justify-content-center">
              <img src={carlogo3} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt=""/>
            </div>
          </Col>

          <Col xs={6} sm={4} md={3} lg={2}>
            <div className="border p-2 bg-light h-100 d-flex align-items-center justify-content-center">
              <img src={carlogo4} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt=""/>
            </div>
          </Col>

          <Col xs={6} sm={4} md={3} lg={2}>
            <div className="border p-2 bg-light h-100 d-flex align-items-center justify-content-center">
              <img src={carlogo5} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt=""/>
            </div>
          </Col>

          <Col xs={6} sm={4} md={3} lg={2}>
            <div className="border p-2 bg-light h-100 d-flex align-items-center justify-content-center">
              <img src={carlogo6} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt=""/>
            </div>
          </Col>

        </Row>
      </Container>

      {/* WHY CHOOSE US */}
      <Container fluid className="ptb-100">
        <Row>
          {/* LEFT */}
          <Col
            lg={6}
            className="text-white p-5"
            style={{ backgroundColor: "#0b1c39" }}
          >
            <p className="text-danger fw-bold fs-6">Our Car Services</p>

            <h2 className="fw-bold mb-4">
              Why Choose Our <br /> Car Services
            </h2>

            <p className="text-light fs-6">
              Car Dealer is the most enticing, creative, modern and multipurpose auto dealer Premium WordPress Theme. Suitable for any car dealer websites, business or corporate websites.
            </p>

            <div className="mt-4">
              <div className="mb-3 p-3 border-bottom">
                <h4>Brake Check & Services</h4>
                <p>Galley simply dummy text lorem Ipsum is of the <br /> printin k a of type and</p>
              </div>
              <div className="p-3 ">
                <h4>Online Appointment</h4>
                <p>Galley simply dummy text lorem Ipsum is of the <br /> printin k a of type and</p>
              </div>
            </div>
          </Col>

          {/* RIGHT img */}
          <Col lg={6} className="p-0">
            <img
              src={mechanicImg}
              alt="mechanic"
              className="img-fluid w-100"
              style={{ height: "100%", objectFit: "cover" }}
            />
          </Col>
        </Row>
      </Container>

      {/* TESTIMONIALS */}
      <Container className="py-5 text-center">
        <p className="text-danger fw-bold fs-6">Our Testimonial</p>
        <h2 className="fw-bold mb-5" style={{ fontSize: "42px" }}>
          What Our Clients Say About
        </h2>

        <Row className="g-4">

          {/* Card 1 */}
          <Col xs={12} md={4}>
            <Card className="border-0 shadow-sm h-100 text-center">

              {/* Top Car Image */}
              <div className="position-relative">
                <Card.Img src={carImg} style={{ height: "200px", objectFit: "cover" }} alt=""/>

                {/* Profile Image */}
                <img
                  src={profile1}
                  alt=""
                  className="rounded-circle border border-3 border-white position-absolute top-100 start-50 translate-middle"
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
              </div>

              <Card.Body className="mt-5">
                <h5 className="text-danger fw-bold">Alice Williams</h5>
                <p className="text-muted mb-3">Auto Dealer</p>

                <p className="text-muted px-3">
                  It has survived not only five centuries. Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </p>

                <h1 className="text-secondary">”</h1>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 2 */}
          <Col xs={12} md={4}>
            <Card className="border-0 shadow-sm h-100 text-center">

              <div className="position-relative">
                <Card.Img src={carImg} style={{ height: "200px", objectFit: "cover" }} alt=""/>

                <img
                  src={profile2}
                  alt=""
                  className="rounded-circle border border-3 border-white position-absolute top-100 start-50 translate-middle"
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
              </div>

              <Card.Body className="mt-5">
                <h5 className="text-danger fw-bold">Michael Bean</h5>
                <p className="text-muted mb-3">Car Dealer</p>

                <p className="text-muted px-3">
                  A galley of type and bled it to make a type specimen book. It has survived not only five centuries.
                </p>

                <h1 className="text-secondary">”</h1>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 3 */}
          <Col xs={12} md={4}>
            <Card className="border-0 shadow-sm h-100 text-center">

              <div className="position-relative">
                <Card.Img src={carImg} style={{ height: "200px", objectFit: "cover" }} alt=""/>

                <img
                  src={profile3}
                  alt=""
                  className="rounded-circle border border-3 border-white position-absolute top-100 start-50 translate-middle"
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
              </div>

              <Card.Body className="mt-5">
                <h5 className="text-danger fw-bold">Felica Queen</h5>
                <p className="text-muted mb-3">Auto Dealer</p>

                <p className="text-muted px-3">
                  Text of the printing and typesetting industry. It has survived not only five centuries.
                </p>

                <h1 className="text-secondary">”</h1>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>

      {/* CTA SECTION */}
      <div className="bg-danger text-white text-center py-5">
        <Container className="py-5">
          <p className="fs-6 fw-bold">What Our Happy Clients say about us</p>
          <h2 className="fw-bold" style={{ fontSize: '48px' }}>
            We Start By Shaping Our Design <br /> Process, With Our Clients As <br /> Partners
          </h2>

          <Button variant="dark" className="mt-3 py-3 px-4 rounded-0">
            Start Investing Now
          </Button>
        </Container>
      </div>
    </>
  );
}

export default About;