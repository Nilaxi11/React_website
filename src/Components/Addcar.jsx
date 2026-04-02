import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function AddCar() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    year: "",
    mileage: "",
    fuel: "",
    transmission: "",
    color: "",
    description: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    // VALIDATION
    if (!form.title) newErrors.title = "Title is required";
    if (!form.price) newErrors.price = "Price is required";
    if (!form.year) newErrors.year = "Year is required";
    if (!form.mileage) newErrors.mileage = "Mileage is required";
    if (!form.fuel || form.fuel === "Fuel Type") newErrors.fuel = "Select fuel type";
    if (!form.transmission || form.transmission === "Transmission") newErrors.transmission = "Select transmission";
    if (!form.color) newErrors.color = "Color is required";
    if (!form.description) newErrors.description = "Description is required";

    setErrors(newErrors);

    // IF NO ERRORS
    if (Object.keys(newErrors).length === 0) {
      alert("Car Added Successfully 🚗");
    }
  };

  return (
    <Container className="py-5">

      <div className="text-center mb-5">
        <p className="text-danger fw-bold">Add New Vehicle</p>
        <h2 className="fw-bold" style={{fontSize:'48px'}}>List Your Car</h2>
      </div>

      <Row className="justify-content-center">
        <Col lg={10}>
          <div className="contact-box p-4">

            <Form onSubmit={handleSubmit}>
              <Row className="g-4">

                <Col md={12}>
                  <h5 className="fw-bold mb-3">Basic Information</h5>
                </Col>

                {/* TITLE */}
                <Col md={6}>
                  <Form.Control
                    name="title"
                    placeholder="Car Title"
                    onChange={handleChange}
                    isInvalid={!!errors.title}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.title}
                  </Form.Control.Feedback>
                </Col>

                {/* PRICE */}
                <Col md={6}>
                  <Form.Control
                    name="price"
                    placeholder="Price"
                    onChange={handleChange}
                    isInvalid={!!errors.price}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.price}
                  </Form.Control.Feedback>
                </Col>

                {/* YEAR */}
                <Col md={6}>
                  <Form.Control
                    name="year"
                    placeholder="Year"
                    onChange={handleChange}
                    isInvalid={!!errors.year}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.year}
                  </Form.Control.Feedback>
                </Col>

                {/* MILEAGE */}
                <Col md={6}>
                  <Form.Control
                    name="mileage"
                    placeholder="Mileage"
                    onChange={handleChange}
                    isInvalid={!!errors.mileage}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.mileage}
                  </Form.Control.Feedback>
                </Col>

                <Col md={12}>
                  <h5 className="fw-bold mt-4 mb-3">Vehicle Details</h5>
                </Col>

                {/* FUEL */}
                <Col md={6}>
                  <Form.Select
                    name="fuel"
                    onChange={handleChange}
                    isInvalid={!!errors.fuel}
                  >
                    <option>Fuel Type</option>
                    <option>Petrol</option>
                    <option>Diesel</option>
                    <option>Electric</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.fuel}
                  </Form.Control.Feedback>
                </Col>

                {/* TRANSMISSION */}
                <Col md={6}>
                  <Form.Select
                    name="transmission"
                    onChange={handleChange}
                    isInvalid={!!errors.transmission}
                  >
                    <option>Transmission</option>
                    <option>Automatic</option>
                    <option>Manual</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.transmission}
                  </Form.Control.Feedback>
                </Col>

                {/* COLOR */}
                <Col md={6}>
                  <Form.Control
                    name="color"
                    placeholder="Exterior Color"
                    onChange={handleChange}
                    isInvalid={!!errors.color}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.color}
                  </Form.Control.Feedback>
                </Col>

                {/* DESCRIPTION */}
                <Col md={12}>
                  <h5 className="fw-bold mt-4 mb-3">Description</h5>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="description"
                    placeholder="Write car details..."
                    onChange={handleChange}
                    isInvalid={!!errors.description}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.description}
                  </Form.Control.Feedback>
                </Col>

                {/* BUTTON */}
                <Col md={12} className="text-center">
                  <Button type="submit" variant="danger" className="px-5 mt-3 py-3 rounded-0">
                    Submit Vehicle
                  </Button>
                </Col>

              </Row>
            </Form>

          </div>
        </Col>
      </Row>

    </Container>
  );
}

export default AddCar;