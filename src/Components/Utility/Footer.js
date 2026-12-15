import React from 'react'
import { Col ,Row} from "react-bootstrap";
import facebook from "../../images/facebook.png";
import instagram from "../../images/instagram.png";
import twitter from "../../images/twitter.png";
import phone from "../../images/phone.png";

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="app-footer-inner">
        <Row className="app-footer-row">
          <Col xs="12" md="5" className="app-footer-brand">
            <div className="app-footer-title" data-no-translate>E-Commerce</div>
            <p className="app-footer-text">متجرك للالكترونيات والاكسسوارات</p>
          </Col>
          <Col xs="6" md="4" className="app-footer-links">
            <div className="footer-shroot">الشروط والاحكام</div>
            <div className="footer-shroot">سيايه الخصوصيه</div>
            <div className="footer-shroot">اتصل بنا</div>
          </Col>
          <Col xs="6" md="3" className="app-footer-contact">
            <div className="d-flex align-items-center app-footer-phone">
              <img width="16px" height="16px" src={phone} alt="" />
              <span className="footer-phone" dir="ltr">+201148988342</span>
            </div>
            <div className="d-flex align-items-center app-footer-social">
              <img width="18px" height="18px" src={facebook} alt="facebook" />
              <img width="18px" height="18px" src={instagram} alt="instagram" />
              <img width="18px" height="18px" src={twitter} alt="twitter" />
            </div>
          </Col>
        </Row>
      </div>
    </footer>
  )
}
