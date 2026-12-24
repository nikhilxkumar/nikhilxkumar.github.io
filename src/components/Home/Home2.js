import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatars.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m an aspiring Data Analyst with an engineering background,
              currently pursuing a Master’s in Electrical Systems Engineering
              at the University of Paderborn. I enjoy turning raw data into
              clear insights that help answer real-world questions and support
              better decisions.
              <br />
              <br />
              I use
              <i>
                <b className="purple">
                  {" "}SQL, Python, and Excel{" "}
                </b>
              </i>
              to clean, explore, and analyze data, and create visualizations
              with
              <i>
                <b className="purple"> Power BI, Tableau, and Python </b>
              </i>
              libraries. My projects include a wine-quality prediction model
              and preparing temperature data for forecasting.
              <br />
              <br />
              I’m especially interested in
              <i>
                <b className="purple">
                  {" "}data analysis, visualization, and applied machine learning{" "}
                </b>
              </i>
               combining analytical thinking with my engineering experience to
              make complex information easier to understand and act on.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
