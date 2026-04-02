import React from "react";
import { Container, Row, Col, Accordion, Form } from "react-bootstrap";
import car1 from "../assets/img/carimg1.jpg";
import car2 from "../assets/img/carimg2.jpg";
import car3 from "../assets/img/carimg3.jpg";
import car4 from "../assets/img/carimg4.jpg";
import car5 from "../assets/img/carimg5.jpg";
import car6 from "../assets/img/carimg6.jpg";
import pageImg from "../assets/img/page.jpg";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaStar, FaRegStar } from "react-icons/fa";
import { PiCaretDoubleRight } from "react-icons/pi";
function Carlisting() {
    return (
        <>
            <Container fluid className="p-0 position-relative">
                <img
                    src={pageImg}
                    alt=""
                    className="w-100"
                    style={{ height: "350px", objectFit: "cover", filter: "brightness(40%)" }}
                />

                <div className="position-absolute bottom-0 start-0 translate-middle-y text-white ps-5">
                    <h1 className="fw-bold">Car Listing</h1>
                    <p className="small">Home <PiCaretDoubleRight /> <span className="text-danger">Car Listing</span></p>
                </div>
            </Container>

            <Container fluid className="py-5 bg-light">
                <Container>
                    <Row>

                        {/* ================= SIDEBAR ================= */}


                        <Col lg={3}>
                            <div className="bg-white p-3 border">

                                <h6 className="fw-bold mb-3">Advanced Search</h6>

                                <p className="small d-flex justify-content-between align-items-center">
                                    <span><FaStar /> Results Found</span>
                                    <span className="badge bg-danger">39</span>
                                </p>

                                <p className="small d-flex justify-content-between align-items-center">
                                    <span><FaShoppingCart /> Compare Vehicles</span>
                                    <span className="badge bg-danger">10</span>
                                </p>

                                <hr />

                                {/* ACCORDION FILTERS */}
                                <Accordion flush>

                                    {/* YEAR */}
                                    <Accordion.Item eventKey="0">
                                        <Accordion.Header>Year</Accordion.Header>
                                        <Accordion.Body>
                                            <Form.Select size="sm">
                                                <option>Select Year</option>
                                                <option>2024</option>
                                                <option>2023</option>
                                                <option>2022</option>
                                            </Form.Select>
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    {/* CONDITION */}
                                    <Accordion.Item eventKey="1">
                                        <Accordion.Header>Condition</Accordion.Header>
                                        <Accordion.Body>
                                            <Form.Select size="sm">
                                                <option>Select Condition</option>
                                                <option>New</option>
                                                <option>Used</option>
                                            </Form.Select>
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    {/* BODY */}
                                    <Accordion.Item eventKey="2">
                                        <Accordion.Header>Body</Accordion.Header>
                                        <Accordion.Body>
                                            <Form.Select size="sm">
                                                <option>Select Body</option>
                                                <option>Sedan</option>
                                                <option>SUV</option>
                                                <option>Hatchback</option>
                                            </Form.Select>
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    {/* MODEL */}
                                    <Accordion.Item eventKey="3">
                                        <Accordion.Header>Model</Accordion.Header>
                                        <Accordion.Body>
                                            <Form.Select size="sm">
                                                <option>Select Model</option>
                                                <option>Audi</option>
                                                <option>BMW</option>
                                                <option>Ford</option>
                                            </Form.Select>
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    {/* TRANSMISSION */}
                                    <Accordion.Item eventKey="4">
                                        <Accordion.Header>Transmission</Accordion.Header>
                                        <Accordion.Body>
                                            <Form.Select size="sm">
                                                <option>Select Transmission</option>
                                                <option>Automatic</option>
                                                <option>Manual</option>
                                            </Form.Select>
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    {/* EXTERIOR COLOR */}
                                    <Accordion.Item eventKey="5">
                                        <Accordion.Header>Exterior Color</Accordion.Header>
                                        <Accordion.Body>
                                            <Form.Select size="sm">
                                                <option>Select Color</option>
                                                <option>Red</option>
                                                <option>Black</option>
                                                <option>White</option>
                                            </Form.Select>
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    {/* INTERIOR COLOR */}
                                    <Accordion.Item eventKey="6">
                                        <Accordion.Header>Interior Color</Accordion.Header>
                                        <Accordion.Body>
                                            <Form.Select size="sm">
                                                <option>Select Interior</option>
                                                <option>Black</option>
                                                <option>Beige</option>
                                            </Form.Select>
                                        </Accordion.Body>
                                    </Accordion.Item>

                                </Accordion>
                            </div>

                            {/* AD BOX */}
                            <div className="mt-4 text-center">

                                <img src="https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/banner.40ed683769e913ecf4d1.webp" className="img-fluid mt-2" alt="banner"/>
                            </div>
                        </Col>

                        {/* ================= MAIN ================= */}
                        <Col lg={9}>

                            {/* FILTER BAR */}
                            {/* <div className="bg-white p-3 mb-4 border d-flex justify-content-between flex-wrap gap-3">

                            <div>
                                <small>PRICE RANGE</small>
                                <input type="range" className="form-range" />
                            </div>

                            <div>
                                <small>PRICE RANGE</small>
                                <input type="range" className="form-range" />
                            </div>

                            <div className="d-flex align-items-end">
                                <button className="btn btn-danger">Search here</button>
                            </div>

                        </div> */}

                            {/* ================= CAR GRID ================= */}
                            <Row className="g-4">

                                {/* CARD 1 */}
                                <Col md={4}>
                                    <div className="car-card bg-white text-center p-3">
                                        <div className="car-img">
                                            <Link to="/car-details/1"><img src={car1} style={{ width: '256px' }} alt="car img"/></Link>

                                        </div>

                                        <div className="stars py-2"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar /></div>

                                        <h6 className="text-danger">Acura Rsx</h6>

                                        <p className="price">
                                            <del>$69,995</del> $35,568
                                        </p>
                                    </div>
                                </Col>

                                {/* CARD 2 */}
                                <Col md={4}>
                                    <div className="car-card bg-white text-center p-3">
                                        <div className="car-img">
                                            <Link to="/car-details/2"><img src={car2} style={{ width: '256px' }} alt="car details"/></Link>
                                        </div>

                                        <div className="stars py-2"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar /></div>

                                        <h6 className="text-danger">2017 Audi R8</h6>

                                        <p className="price">
                                            <del>$69,995</del> $35,568
                                        </p>
                                    </div>
                                </Col>

                                {/* CARD 3 */}
                                <Col md={4}>
                                    <div className="car-card bg-white text-center p-3">
                                        <div className="car-img">
                                            <Link to="/car-details/3"><img src={car3} style={{ width: '256px' }} alt="car details"/></Link>
                                        </div>

                                        <div className="stars py-2"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar /></div>

                                        <h6 className="text-danger">Bentley Bentayga</h6>

                                        <p className="price">
                                            <del>$69,995</del> $35,568
                                        </p>
                                    </div>
                                </Col>

                                {/* CARD 4 */}
                                <Col md={4}>
                                    <div className="car-card bg-white text-center p-3">
                                        <div className="car-img">
                                            <Link to="/car-details/4"><img src={car4} style={{ width: '256px' }} alt="car details"/></Link>
                                        </div>

                                        <div className="stars py-2"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar /></div>

                                        <h6 className="text-danger">Audi Q3 Prestige</h6>

                                        <p className="price">
                                            <del>$69,995</del> $35,568
                                        </p>
                                    </div>
                                </Col>

                                {/* CARD 5 */}
                                <Col md={4}>
                                    <div className="car-card bg-white text-center p-3">
                                        <div className="car-img">
                                            <Link to="/car-details/5"><img src={car5} style={{ width: '256px' }} alt="car details"/></Link>
                                        </div>

                                        <div className="stars py-2"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar /></div>

                                        <h6 className="text-danger">Ford F-150</h6>

                                        <p className="price">
                                            <del>$69,995</del> $35,568
                                        </p>
                                    </div>
                                </Col>

                                {/* CARD 6 */}
                                <Col md={4}>
                                    <div className="car-card bg-white text-center p-3">
                                        <div className="car-img">
                                            <Link to="/car-details/6"><img src={car6} style={{ width: '256px' }} alt="car details"/></Link>
                                        </div>

                                        <div className="stars py-2"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar /></div>

                                        <h6 className="text-danger">BMW M6</h6>

                                        <p className="price">
                                            <del>$69,995</del> $35,568
                                        </p>
                                    </div>
                                </Col>

                            </Row>

                        </Col>
                    </Row>
                </Container>
            </Container>
        </>
    );
}

export default Carlisting;