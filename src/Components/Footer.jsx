import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import lightlogo from "../assets/img/lightlogo.png"
import blog2 from "../assets/img/blog2.jpg";
import blog3 from "../assets/img/blog3.jpg";
import blog4 from "../assets/img/blog4.jpg";
function Footer() {
    return (
        <footer className="footer-section text-white pt-5 bg-dark">

            <Container>
                <Row className="g-4">

                    {/* ABOUT */}
                    <Col lg={3} md={6}>
                        <h5 className="fw-bold mb-3"><img src={lightlogo} alt="logo" style={{ width: '200px' }} /></h5>
                        <p className="text-light">
                            We provide everything you need to build an amazing dealership.
                        </p>
                        <p><span className="text-danger px-2"><FaLocationDot /></span>1635 Franklin Street Montgomery, Near Sherwood <br /> Mall. AL 36104</p>
                        <p><span className="text-danger px-2"><FaPhoneAlt /></span>(007) 123 456 7890</p>
                        <p><span className="text-danger px-2"><CiMail /></span>support@website.com</p>
                    </Col>

                    {/* QUICK LINKS */}
                    <Col lg={3} md={6}>
                        <h5 className="fw-bold mb-3">Quick Links</h5>
                        <ul className="list-unstyled py-2">
                            <li className="py-2"><span className="px-2"><MdKeyboardDoubleArrowRight /></span>Change Oil and Filter</li>
                            <li className="py-2"><span className="px-2"><MdKeyboardDoubleArrowRight /></span>Brake Pads Replacement</li>
                            <li className="py-2"><span className="px-2"><MdKeyboardDoubleArrowRight /></span>Timing Belt Replacement</li>
                            <li className="py-2"><span className="px-2"><MdKeyboardDoubleArrowRight /></span>Pre-purchase Car Inspection</li>
                            <li className="py-2"><span className="px-2"><MdKeyboardDoubleArrowRight /></span>Starter Replacement</li>
                            <li className="py-2"><span className="px-2"><MdKeyboardDoubleArrowRight /></span>Air Conditioning</li>
                        </ul>
                    </Col>


                    {/* RECENT POSTS */}
                    <Col lg={3} md={6}>
                        <h5 className="fw-bold mb-3">Recent Posts</h5>

                        {/* POST 1 */}
                        <div className="d-flex mb-3 align-items-center">
                            <img src={blog2} alt="blog feature" width="70" className="me-3" />

                            <div>
                                <p className="mb-1 small text-white">
                                    Seven Must-Have Features...
                                </p>
                                <small className="text-muted">Jan 24, 2022</small>
                            </div>
                        </div>

                        {/* POST 2 */}
                        <div className="d-flex mb-3 align-items-center">
                            <img src={blog3} alt="blog sales" width="70" className="me-3" />

                            <div>
                                <p className="mb-1 small ">
                                    Boosting Car Sales...
                                </p>
                                <small className="text-muted">Feb 16, 2022</small>
                            </div>
                        </div>

                        {/* POST 3 */}
                        <div className="d-flex align-items-center">
                            <img src={blog4} alt="blog feature" width="70" className="me-3" />

                            <div>
                                <p className="mb-1 small text-white">
                                    Electric Vehicles Future...
                                </p>
                                <small className="text-muted">Feb 28, 2022</small>
                            </div>
                        </div>
                    </Col>


                    {/* SUBSCRIBE */}
                    <Col lg={3} md={6}>
                        <h5 className="fw-bold mb-3">Subscribe Our Newsletter</h5>

                        <p className=" lh-2">
                           Keep up on our always evolving products features and technology.
                            Enter your e-mail and subscribe to our newsletter.
                        </p>

                        <input
                            type="email"
                            placeholder="Enter your Email"
                            className="form-control mb-3 bg-transparent border-secondary" 
                        />

                        <button className="btn btn-danger px-4 py-2 rounded-0">
                            Subscribe
                        </button>
                    </Col>

                </Row>

                {/* BOTTOM */}
                <div className="text-center mt-5 pt-3 pb-5 border-top border-secondary">
                    <p className="mb-0 text-secondary">
                       ©Copyright 2026  <span className="text-danger">Car Dealer</span> Developed by <span className="text-danger">Potenzaglobalsolutions</span>
                    </p>
                </div>

            </Container>

        </footer>
    );
}

export default Footer;