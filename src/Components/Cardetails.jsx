import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Button, Tabs, Tab } from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";
import car1 from "../assets/img/carimg1.jpg";
import car2 from "../assets/img/carimg2.jpg";
import car3 from "../assets/img/carimg3.jpg";
import car4 from "../assets/img/carimg4.jpg";
import car5 from "../assets/img/carimg5.jpg";
import car6 from "../assets/img/carimg6.jpg";
import { Link } from "react-router-dom";

function Cardetails() {
  const { id } = useParams();

  let car;

  // SIMPLE DATA
  if (id === 1) {
    car = { name: "Audi R8", price: "$35,568", main: car1, img1: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/01.362ec43199bf46291b70.webp", img2: "	https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/02.9281aae23eed67c751c8.webp", img3: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/03.0f9f8a6c5a8cd19e760e.webp", img4: "	https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/04.dd85a073e84591fe50ba.webp" };
  } else if (id === 2) {
    car = { name: "BMW M6", price: "$60,000", main: car2, img1: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/01.362ec43199bf46291b70.webp", img2: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/02.9281aae23eed67c751c8.webp", img3: "	https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/03.0f9f8a6c5a8cd19e760e.webp", img4: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/04.dd85a073e84591fe50ba.webp" };
  } else if (id === 3) {
    car = { name: "Ford F-150", price: "$32,000", main: car3, img1: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/01.c3efe61ea981f0d442ed.webp", img2: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/02.e6e724f053d25922a5c6.webp", img3: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/03.e8f4e49107da9db93a72.webp", img4: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/04.4ddb317761bb06d50ad5.webp" };
  } else if (id === 4) {
    car = { name: "Audi Q3", price: "$28,000", main: car4, img1: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/01.29ad0c6302074f80d535.webp", img2: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/02.8a56760617a054d5ab28.webp", img3: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/03.02669632460e4a97f50b.webp", img4: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/04.dc9db0f510fb07002abe.webp" };
  } else if (id === 5) {
    car = { name: "Bentley Bentayga", price: "$85,000", main: car5, img1: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/01.03288e2c19cb4c0a6346.webp", img2: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/02.9cbe23d631f70e9b8471.webp", img3: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/03.59400d7a931a4990cfb7.webp", img4: "	https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/04.cb64e28d06f3be105ff7.webp" };
  } else {
    car = { name: "Acura RSX", price: "$30,000", main: car6, img1: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/01.36e4f186ba4e75f4acd7.webp", img2: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/02.c3580348c092633b4a17.webp", img3: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/03.5da487a9aca1be578eae.webp", img4: "https://themes.potenzaglobalsolutions.com/react/car-dealer/static/media/04.70a3ed698e54063b34ae.webp" };
  }

  const [mainImg, setMainImg] = useState(car.main);

  return (
    <Container className="py-5">

      <Row>
        {/* LEFT SIDE */}
        <Col lg={8}>

          {/* MAIN IMAGE */}
          <div className="main-img mb-3">
            <img src={mainImg} alt="car mainimg"/>
          </div>

          {/* THUMBNAILS */}
          <Row className="g-2 mb-4">
            <Col xs={3}><img src={car.img1} alt="car img main" className="thumb-img" onClick={() => setMainImg(car.img1)} /></Col>
            <Col xs={3}><img src={car.img2} alt="car img main" className="thumb-img" onClick={() => setMainImg(car.img2)} /></Col>
            <Col xs={3}><img src={car.img3} alt="car img main" className="thumb-img" onClick={() => setMainImg(car.img3)} /></Col>
            <Col xs={3}><img src={car.img4} alt="car img main" className="thumb-img" onClick={() => setMainImg(car.img4)} /></Col>
          </Row>

          {/* TABS SECTION */}
          <Tabs defaultActiveKey="overview" className="mb-3 text-black">

            <Tab eventKey="overview" title="General Information">
              <h3>consectetur adipisicing elit</h3>
              <p className="text-muted pb-2">
                Temporibus possimus quasi beatae, consectetur adipisicing elit. Obcaecati unde molestias sunt officiis aliquid sapiente, numquam, porro perspiciatis neque voluptatem sint hic quam eveniet ad adipisci laudantium corporis ipsam ea!
              </p>
              <p className="text-muted pb-2">Consectetur adipisicing elit. Dicta, amet quia ad debitis fugiat voluptatem neque dolores tempora iste saepe cupiditate, molestiae iure voluptatibus est beatae? Culpa, illo a You will begin to realize why, consectetur adipisicing elit. Commodi, doloribus, earum modi consectetur molestias asperiores sequi ipsam neque error itaque veniam culpa eligendi similique ducimus nulla, blanditiis, perspiciatis atque saepe! veritatis.</p>
              <p className="text-muted pb-2">Adipisicing consectetur elit. Dicta, amet quia ad debitis fugiat voluptatem neque dolores tempora iste saepe cupiditate, molestiae iure voluptatibus est beatae? Culpa, illo a You will begin to realize why, consectetur adipisicing elit. Commodi, doloribus, earum modi consectetur molestias asperiores.</p>
              <p className="text-muted pb-2">Voluptatem adipisicing elit. Dicta, amet quia ad debitis fugiat neque dolores tempora iste saepe cupiditate, molestiae iure voluptatibus est beatae? Culpa, illo a You will begin to realize why, consectetur adipisicing elit. Commodi, You will begin to realize why, consectetur adipisicing elit. Laudantium nisi eaque maxime totam, iusto accusantium esse placeat rem at temporibus minus architecto ipsum eveniet. Delectus cum sunt, ea cumque quas! doloribus, earum modi consectetur molestias asperiores sequi ipsam neque error itaque veniam culpa eligendi similique ducimus nulla, blanditiis, perspiciatis atque saepe! veritatis.</p>
            </Tab>
            {/* 2 */}
            <Tab eventKey="features" title="Features & Options">

              <div className="table-responsive mt-3">
                <table className="table feature-table align-middle">

                  <tbody>

                    <tr>
                      <td>Air Conditioning</td>
                      <td>Mark</td>
                    </tr>

                    <tr>
                      <td>Alloy Wheels</td>
                      <td>Jacob</td>
                    </tr>

                    <tr>
                      <td>Anti-Lock Brakes (ABS)</td>
                      <td>Larry</td>
                    </tr>

                    <tr>
                      <td>Anti-Theft</td>
                      <td>Larry</td>
                    </tr>

                    <tr>
                      <td>Anti-Starter</td>
                      <td>Larry</td>
                    </tr>

                    <tr>
                      <td>Alloy Wheels</td>
                      <td>Larry</td>
                    </tr>

                  </tbody>

                </table>
              </div>

            </Tab>
            {/* 3 */}
            <Tab eventKey="specs" title="Vehicle Overview">
              <h3>consectetur adipisicing elit</h3>
              <p className="text-muted pb-2">
                Temporibus possimus quasi beatae, consectetur adipisicing elit. Obcaecati unde molestias sunt officiis aliquid sapiente, numquam, porro perspiciatis neque voluptatem sint hic quam eveniet ad adipisci laudantium corporis ipsam ea!
              </p>
              <p className="text-muted pb-2">Consectetur adipisicing elit. Dicta, amet quia ad debitis fugiat voluptatem neque dolores tempora iste saepe cupiditate, molestiae iure voluptatibus est beatae? Culpa, illo a You will begin to realize why, consectetur adipisicing elit. Commodi, doloribus, earum modi consectetur molestias asperiores sequi ipsam neque error itaque veniam culpa eligendi similique ducimus nulla, blanditiis, perspiciatis atque saepe! veritatis.</p>
              <p className="text-muted pb-2">Adipisicing consectetur elit. Dicta, amet quia ad debitis fugiat voluptatem neque dolores tempora iste saepe cupiditate, molestiae iure voluptatibus est beatae? Culpa, illo a You will begin to realize why, consectetur adipisicing elit. Commodi, doloribus, earum modi consectetur molestias asperiores.</p>
              <p className="text-muted pb-2">Voluptatem adipisicing elit. Dicta, amet quia ad debitis fugiat neque dolores tempora iste saepe cupiditate, molestiae iure voluptatibus est beatae? Culpa, illo a You will begin to realize why, consectetur adipisicing elit. Commodi, You will begin to realize why, consectetur adipisicing elit. Laudantium nisi eaque maxime totam, iusto accusantium esse placeat rem at temporibus minus architecto ipsum eveniet. Delectus cum sunt, ea cumque quas! doloribus, earum modi consectetur molestias asperiores sequi ipsam neque error itaque veniam culpa eligendi similique ducimus nulla, blanditiis, perspiciatis atque saepe! veritatis.</p>
            </Tab>

          </Tabs>

        </Col>

        {/* RIGHT SIDE */}
        <Col lg={4}>
          <div className="detail-box">

            <h4 className="fw-bold">{car.name}</h4>

            <div className="stars py-2"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar /></div>


            <h3 className="text-danger">{car.price}</h3>

            <hr />

            <ul className="list-unstyled small">
              <li><b>Condition:</b> New</li>
              <li><b>Year:</b> 2020</li>
              <li><b>Mileage:</b> 20,000 km</li>
              <li><b>Fuel Type:</b> Petrol</li>
              <li><b>Transmission:</b> Automatic</li>
            </ul>

           <Link to="/contact"> <Button variant="danger" className="w-100 mt-3">
              Contact Dealer
            </Button></Link>

          </div>

          {/* DEALER BOX */}
          <div className="dealer-box mt-4 text-center">
            <h6 className="fw-bold">Need Help?</h6>
            <p className="small text-muted">Contact our expert dealer</p>
            <Button variant="dark" size="sm">Call Now</Button>
          </div>

        </Col>
      </Row>

    </Container>
  );
}

export default Cardetails;