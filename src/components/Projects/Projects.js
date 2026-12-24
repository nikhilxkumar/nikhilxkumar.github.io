import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              isBlog={false}
              title="Photonic Neural Network for MNIST"
              description="Simulated a free-space photonic neural network to classify handwritten MNIST digits. Images are encoded as light-field amplitudes and propagated through three trainable phase masks using FFT-based Rayleigh–Sommerfeld integration before reaching a ten-region detector. Compared baseline and focus-based training objectives: the baseline reached 89.94% test accuracy, while the focus objective reached 88.42% and improved end-to-end optical efficiency from 0.03% to 1.00%."
              ghLink="https://github.com/nikhilxkumar/Photonic-Neural-Network-for-MNIST"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              isBlog={false}
              title="Deloitte Australia Data Analytics Job Simulation"
              description="Completed a data analytics job simulation on Forage. Classified data in Excel and built a Tableau dashboard to explore findings and draw business conclusions."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              isBlog={false}
              title="Wine Quality Prediction"
              description="Built a Logistic Regression classification model to predict wine quality, achieving 72% accuracy. Applied feature selection and visualized decision boundaries to support model interpretation and evaluate performance."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              isBlog={false}
              title="Temperature Predictor"
              description="Prepared large-scale temperature datasets by cleaning data, handling missing values, and building preprocessing pipelines. Developed a regression model to forecast temperatures, with R-squared values ranging from 0.7 to 1.0."
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
