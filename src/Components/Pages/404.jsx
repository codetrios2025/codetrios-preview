import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const NotFound = () => {
  return(
    <div className="noFound">
      <Container>
        <Row>
          <Col>
            <div className="content">
              <h5>404</h5>
              <h1>Page Not Found</h1>
              <div className="noFoundBtn">
                <Link to="/" className="notFound__btn notFound__btn--primary"> Back to Home </Link>
                <button type="button" className="notFound__btn notFound__btn--secondary" onClick={() => window.history.back()} > Go Back </button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default NotFound;