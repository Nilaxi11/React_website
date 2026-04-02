import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function Login() {

  const [isLogin, setIsLogin] = useState(true);

  return (
    <Container className="ptb-100">

      <Row className="justify-content-center">
        <Col lg={6}>

          <div className="contact-box p-4">

            {/* TOGGLE */}
            <div className="text-center mb-4">
              <Button
                variant={isLogin ? "danger" : "light"}
                className="me-2"
                onClick={() => setIsLogin(true)}
              >
                Login
              </Button>

              <Button
                variant={!isLogin ? "danger" : "light"}
                onClick={() => setIsLogin(false)}
              >
                Register
              </Button>
            </div>

            {/* LOGIN */}
            {isLogin ? (
              <>
                <h5 className="text-center mb-3">Login</h5>

                <Form>
                  <Form.Control className="mb-3" placeholder="Email" />
                  <Form.Control className="mb-3" type="password" placeholder="Password" />

                  <Button variant="danger" className="w-100">
                    Login
                  </Button>
                </Form>
              </>
            ) : (
              <>
                {/* REGISTER */}
                <h5 className="text-center mb-3">Register</h5>

                <Form>
                  <Row>
                    <Col md={6}>
                      <Form.Control className="mb-3" placeholder="First Name" />
                    </Col>
                    <Col md={6}>
                      <Form.Control className="mb-3" placeholder="Last Name" />
                    </Col>
                  </Row>

                  <Form.Control className="mb-3" placeholder="Email" />
                  <Form.Control className="mb-3" placeholder="Phone" />
                  <Form.Control className="mb-3" type="password" placeholder="Password" />

                  <Button variant="danger" className="w-100">
                    Register
                  </Button>
                </Form>
              </>
            )}

            {/* SWITCH */}
            <p className="text-center mt-3 small">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <span
                className="text-danger ms-1"
                style={{ cursor: "pointer" }}
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "Register" : "Login"}
              </span>
            </p>

          </div>

        </Col>
      </Row>

    </Container>
  );
}

export default Login;