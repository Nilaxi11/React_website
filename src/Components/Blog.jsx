import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaRegComments, FaShareAlt } from "react-icons/fa";

import blog1 from "../assets/img/blog1.jpg";
import blog2 from "../assets/img/blog2.jpg";
import blog3 from "../assets/img/blog3.jpg";
import blog4 from "../assets/img/blog4.jpg";
import blog5 from "../assets/img/blog5.jpg";
import blog6 from "../assets/img/blog6.jpg";
import blog7 from "../assets/img/blog7.jpg";
import blog8 from "../assets/img/blog8.jpg";
import blog9 from "../assets/img/blog9.jpg";
import profile from "../assets/img/profile1.jpg";
import profile2 from "../assets/img/profile2.jpg";
import profile3 from "../assets/img/profile3.jpg";
import pageImg from "../assets/img/page.jpg";
import { PiCaretDoubleRight } from "react-icons/pi";
function Blog() {
  return (

    <>
      <Container fluid className="p-0 position-relative">
        <img
          src={pageImg}
          alt="Blog page banner"
          className="w-100"
          style={{ height: "350px", objectFit: "cover", filter: "brightness(40%)" }}
        />

        <div className="position-absolute bottom-0 start-0 translate-middle-y text-white ps-5">
          <h1 className="fw-bold">Blog</h1>
          <p className="small">Home <PiCaretDoubleRight /> <span className="text-danger">Blog</span></p>
        </div>
      </Container>


      <Container className="py-5">
        <Row className="g-4">

          {/* CARD 1 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog1} alt="Car blog post" />
              </div>

              {/* AUTHOR STRIP */}


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile} alt="profile" />
                    <span>John Doe</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  SEVEN MUST-HAVE FEATURES IN MODERN CARS
                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>

          {/* CARD 2 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog2} alt="Car blog post" />
              </div>


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile2} alt="profile2" />
                    <span>Paul Flavius</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  Boosting Car Sales with Innovative Marketing

                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>
          {/* CARD 3 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog3} alt="Car blog post" />
              </div>

              {/* AUTHOR STRIP */}


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile3} alt="profile3" />
                    <span>Sara Lisbon</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  Electric Vehicles Future of the Car Industry
                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>

          {/* CARD 4 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog4} alt="Car blog post" />
              </div>

              {/* AUTHOR STRIP */}


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile} alt="profile4" />
                    <span>John Doe</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  Dealership Success Beyond Just Selling Cars
                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>
          {/* CARD 5 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog5} alt="Car blog post" />
              </div>

              {/* AUTHOR STRIP */}


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile} alt="profile5" />
                    <span>John Doe</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  Digital Showrooms: The New Era of Selling
                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>
          {/* CARD 6 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog6} alt="Car blog post" />
              </div>

              {/* AUTHOR STRIP */}


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile} alt="profile6" />
                    <span>John Doe</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  Now go push your own limits and succeed!
                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>
          {/* CARD 7 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog7} alt="Car blog post" />
              </div>

              {/* AUTHOR STRIP */}


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile} alt="profile" />
                    <span>John Doe</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  SEVEN MUST-HAVE FEATURES IN MODERN CARS
                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>
          {/* CARD 8 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog8} alt="Car blog post" />
              </div>

              {/* AUTHOR STRIP */}


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile} alt="profile" />
                    <span>John Doe</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  SEVEN MUST-HAVE FEATURES IN MODERN CARS
                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>
          {/* CARD 9 */}
          <Col lg={4} md={6}>
            <Card className="blog-card border-0">

              {/* IMAGE SECTION */}
              <div className="blog-img-wrapper">
                <img src={blog9} alt="Car blog post" />
              </div>

              {/* AUTHOR STRIP */}


              {/* CONTENT */}
              <Card.Body className="text-center border">
                <div className="author-strip">
                  <div className="d-flex align-items-center">
                    <img src={profile} alt="profile" />
                    <span>John Doe</span>
                  </div>

                  <div className="icons">
                    <FaRegComments /> <span>5</span>
                  </div>
                </div>
                <h6 className="title mt-3">
                  SEVEN MUST-HAVE FEATURES IN MODERN CARS
                </h6>

                <div className="divider mt-3"></div>

                <p className="desc">
                  You will begin to realize why this exercise is called the Dickens Pattern with reference to the ghost showing Scroo
                </p>
              </Card.Body>

            </Card>
          </Col>



        </Row>
      </Container>
    </>
  );
}

export default Blog;