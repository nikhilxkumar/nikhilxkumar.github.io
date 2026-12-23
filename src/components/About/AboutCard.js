import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Nikhil</span>{" "}
            based in <span className="purple">Paderborn, Germany</span>. I’m
            pursuing a Master’s in{" "}
            <span className="purple">Electrical Systems Engineering</span> at
            the University of Paderborn, following a Bachelor’s degree in
            Electrical and Electronics Engineering.
            <br />
            <br />
            With my engineering background, I enjoy using data to understand
            problems and uncover useful insights. I work with{" "}
            <span className="purple">
              SQL, Python, and Excel
            </span>{" "}
            to prepare and analyze data, and use tools such as{" "}
            <span className="purple">Power BI and Tableau</span> to present
            findings clearly.
            <br />
            <br />
            As a working student at GoodSigns e.K., I carry out retail inventory
            audits with a focus on data accuracy and help coordinate small teams.
            My projects include building a Tableau dashboard, predicting wine
            quality with machine learning, and preparing temperature data for
            forecasting.
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Data preparation, analysis, and quality checks
            </li>
            <li className="about-activity">
              <ImPointRight /> Dashboards and clear data visualizations
            </li>
            <li className="about-activity">
              <ImPointRight /> Applying analytical thinking to real-world problems
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Turning data into clear, useful insights."{" "}
          </p>
          <footer className="blockquote-footer">Nikhil</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
