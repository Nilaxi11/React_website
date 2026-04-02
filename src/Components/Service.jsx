import React from 'react'
import { Container, Row, Col } from "react-bootstrap";
import { PiCaretDoubleRight } from "react-icons/pi";
import pageImg from "../assets/img/page.jpg";
import c1 from "../assets/img/c1.jpg"
import c2 from "../assets/img/c2.jpg"
import c3 from "../assets/img/c3.jpg"
import app from "../assets/img/mobile.jpg"
import { FaArrowRightLong } from "react-icons/fa6";
import carlogo1 from "../assets/img/carlogo1.jpg"
import carlogo2 from "../assets/img/carlogo2.jpg"
import carlogo3 from "../assets/img/carlogo3.jpg"
import carlogo4 from "../assets/img/carlogo4.jpg"
import carlogo5 from "../assets/img/carlogo5.jpg"
import carlogo6 from "../assets/img/carlogo6.jpg"
function Service() {
    return (
        <>
            {/* service */}
            <Container fluid className="p-0 position-relative">
                <img
                    src={pageImg}
                    alt="page-img"
                    className="w-100"
                    style={{ height: "350px", objectFit: "cover", filter: "brightness(40%)" }}
                />

                <div className="position-absolute bottom-0 start-0 translate-middle-y text-white ps-5">
                    <h1 className="fw-bold">Service</h1>
                    <p className="small">Home <PiCaretDoubleRight /> <span className="text-danger">Service</span></p>
                </div>
            </Container>

            {/* app feature */}
            <Container className="py-5 text-center">
                <p className="text-danger small fw-bold">App Features</p>
                <h2 className="fw-bold mb-5">
                    App Features That Help Manage <br /> Business Organized
                </h2>

                <Row className="g-4">

                    {/* Card 1 */}
                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm">
                            <h5 className="fw-bold">Compare Cars</h5>
                            <p className="text-muted small">
                                fs-6 text-start  Aliquid illo similique minima magni quidem sequi corporis fugiat type and quidem sequi corporis fugiat type and
                            </p>

                            <div className="bg-danger text-white py-2 mb-3">Compare Cars</div>

                            <img src={c1} className="w-100" alt='c1'/>
                        </div>
                    </Col>

                    {/* Card 2 */}
                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm">
                            <h5 className="fw-bold">Financial Calculator</h5>
                            <p className="text-muted small">
                                Aliquid illo similique minima magni quidem sequi corporis fugiat type and
                            </p>

                            <div className="bg-danger text-white py-2 mb-3">Financial Calculator</div>

                            <img src={c2} className="w-100" alt='c2'/>
                        </div>
                    </Col>

                    {/* Card 3 */}
                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm">
                            <h5 className="fw-bold">Car Inventory</h5>
                            <p className="text-muted small">
                                Aliquid illo similique minima magni quidem sequi corporis fugiat type and
                            </p>

                            <div className="bg-danger text-white py-2 mb-3">Car Dealer</div>

                            <img src={c3} className="w-100" alt='c3'/>
                        </div>
                    </Col>

                </Row>
            </Container>

            {/* service block */}
            <Container className="py-5 text-center">
                <p className="text-danger small fw-bold">App Features</p>
                <h2 className="fw-bold mb-5">
                    We Provide Best Vehicles Solution <br /> & Awesome Services
                </h2>

                <Row className="g-4">

                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm h-100">
                            <h5 className='text-start'>EV Batteries</h5>
                            <p className="text-muted fs-6 text-start">Aliquid illo similique minima magni quidem sequi corporis fugiat type and</p>
                            <p className="text-danger pt-3 text-start">Read More <span className="px-2"><FaArrowRightLong /></span></p>

                        </div>
                    </Col>

                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm h-100">
                            <h5 className='text-start'>Air Conditioning</h5>
                            <p className="text-muted fs-6 text-start">Aliquid illo similique minima magni quidem sequi corporis fugiat type and</p>
                            <p className="text-danger pt-3 text-start">Read More <span className="px-2"><FaArrowRightLong /></span></p>

                        </div>
                    </Col>

                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm h-100">
                            <h5 className='text-start'>Power Steering</h5>
                            <p className="text-muted fs-6 text-start">Aliquid illo similique minima magni quidem sequi corporis fugiat type and</p>
                            <p className="text-danger pt-3 text-start">Read More <span className="px-2"><FaArrowRightLong /></span></p>

                        </div>
                    </Col>

                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm h-100">
                            <h5 className='text-start'>Engine Management</h5>
                            <p className="text-muted fs-6 text-start">Aliquid illo similique minima magni quidem sequi corporis fugiat type and</p>
                            <p className="text-danger pt-3 text-start">Read More <span className="px-2"><FaArrowRightLong /></span></p>

                        </div>
                    </Col>

                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm h-100">
                            <h5 className='text-start'>Charging Station</h5>
                            <p className="text-muted fs-6 text-start">Aliquid illo similique minima magni quidem sequi corporis fugiat type and</p>
                            <p className="text-danger pt-3 text-start">Read More <span className="px-2"><FaArrowRightLong /></span></p>

                        </div>
                    </Col>

                    <Col md={4}>
                        <div className="bg-light p-4 rounded shadow-sm h-100">
                            <h5 className='text-start'>EV Fast Charging</h5>
                            <p className="text-muted fs-6 text-start">Aliquid illo similique minima magni quidem sequi corporis fugiat type and</p>
                            <p className="text-danger pt-3 text-start">Read More <span className="px-2"><FaArrowRightLong /></span></p>

                        </div>
                    </Col>

                </Row>
            </Container>

            {/* app */}
            <Container fluid className="py-5 bg-light">
                <Container>
                    <Row className="align-items-center">

                        {/* Left */}
                        <Col md={6}>
                            <p className="text-danger fw-bold small">Download App Now</p>
                            <h2 className="fw-bold mb-3">Download Our Car Dealer Application.</h2>

                            <p className="text-muted small">
                                Car Dealer is the most enticing, creative, modern and multipurpose auto dealer Premium WordPress Theme.
                            </p>

                            <ul className="text-muted small">
                                <li>What maintenance does an electric car need?</li>
                                <li>Analyse each tyre for any excess tread wear.</li>
                                <li>Access control put an electric vehicle charge.</li>
                            </ul>

                            <div className="d-flex gap-3 mt-3">
                                <button className="btn btn-danger">App Store</button>
                                <button className="btn btn-dark">Google Play</button>
                            </div>
                        </Col>

                        {/* Right */}
                        <Col md={6} className="text-center">
                            <img src={app} alt='mobileapp' className="img-fluid" style={{ maxHeight: "400px" }} />
                        </Col>

                    </Row>
                </Container>
            </Container>

            {/* partner */}
            <Container className="py-4 text-center">
                <p className="text-muted small">OUR PARTNERS & SUPPORTERS</p>

                <Row className="g-3 justify-content-center">

                    <Col xs={6} md={2}>
                        <div className="border p-2">
                            <img src={carlogo1} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt="carlogo"/>
                        </div>
                    </Col>

                    {/* 2 */}
                    <Col xs={6} md={2}>
                        <div className="border p-2">
                            <img src={carlogo2} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt="carlogo"/>
                        </div>
                    </Col>
                    {/* 3 */}
                    <Col xs={6} md={2}>
                        <div className="border p-2">
                            <img src={carlogo3} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt="carlogo"/>
                        </div>
                    </Col>

                    {/* 4 */}
                    <Col xs={6} md={2}>
                        <div className="border p-2">
                            <img src={carlogo4} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt="carlogo"/>
                        </div>
                    </Col>

                    {/* 5 */}
                    <Col xs={6} md={2}>
                        <div className="border p-2">
                            <img src={carlogo5} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt="carlogo"/>
                        </div>
                    </Col>

                    {/* 6 */}
                    <Col xs={6} md={2}>
                        <div className="border p-2">
                            <img src={carlogo6} fluid style={{ maxHeight: "60px", objectFit: "contain" }} alt="carlogo"/>
                        </div>
                    </Col>

                </Row>
            </Container>
        </>
    )
}

export default Service
