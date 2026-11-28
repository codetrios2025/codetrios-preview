import React, { useState } from 'react';
import { Container, Row, Col } from "react-bootstrap";
import './About.css';
import webImage from '../../assets/images/growth_about.webp';
import webImageSmall from '../../assets/images/growth_about-800.webp';
import { ArrowUpRight, Workflow, ShieldCheck, ChartNoAxesCombined, MonitorSmartphone, Bot } from "lucide-react";
import { Link } from 'react-router-dom';
import ContactUs from './Contact';

const whyChooseData = [
  {
    title: "End-to-End Development",
    icon: Workflow,
    content: "Design, full-stack engineering, and launch—handled by one expert team.",
  },
  {
    title: "SEO & Geo-Targeted Growth",
    icon: ChartNoAxesCombined,
    content: "Built to rank higher on search engines and attract local customers.",
  },
  {
    title: "Continuous Care & Security",
    icon: ShieldCheck,
    content: "24/7 performance tracking, updates, and maintenance long after launch.",
  },
  {
    title: "Responsive Mobile Design",
    icon: MonitorSmartphone,
    content: "Seamless, ultra-fast performance across every device and screen size.",
  },
  {
    title: "AI chatboat Development",
    icon: Bot,
    content: "We build chatboat where customer can chat and response according to there requirement.",
  },
];

const AboutUs = () =>{
  const [isOPen, setIsopen] = useState(false);
    const formOpenHandler=()=>{
        setIsopen(true);
    }
    const formCloseHandler=()=>{
        setIsopen(false);
    }


    //console.log(aboutContent)
    return(
      <div className="newAbout">
        <section aria-labelledby="about-title">
            <Container>
                <Row>
                    <Col md={5}>
                        {/* figure wipes open; the image inside settles from a zoom and drifts slightly while you scroll */}
                        <figure data-reveal="clip" data-reveal-duration="1.3s">
                            <img src={webImageSmall} srcSet={`${webImageSmall} 800w, ${webImage} 1536w`} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 42vw, 550px" className='imgFull' alt='CodeTrios digital solutions and web development' width="1536" height="1024" loading="lazy" data-parallax="0.01" />
                        </figure>
                    </Col>
                    <Col md={7}>
                        <div className="aboutContent">
                          <div className='sectionHead'>
                            <div className="tag" data-reveal="up">About Codetrios</div>
                            <h2 id="about-title" data-reveal="up">High-Performance Web Development That Grow Your Business</h2>
                          </div>
                            <p data-reveal="up">Codetrios is a <span>Best Website Development Company in Delhi/NCR</span>, ensures that the whole technical part is flawlessly managed and compliments the creative design of web pages with fast loading speed and error-free functioning.</p>
                            <p data-reveal="up">A Creative Web Designing Company in Delhi makes sure your website has a responsive, trendy design, with customers placed in the centre to give a Best representation to your business brand. </p>
                            <p data-reveal="up">We are professional eCommerce platforms, digital marketing, software development and web development With AI chatboat , helping businesses strengthen their online presence, improve customer engagement, and achieve sustainable growth in your business </p>
                            <p data-reveal="up">Our work doesn’t stop at launch. We provide continuous website maintenance, updates, security monitoring, and performance optimization to ensure long-term success. </p>
                            {/* <ul>
                                <li data-reveal="left">Top Digital Service: <span>We craft future-ready websites with creative finesse.</span></li>
                                <li data-reveal="left">Seamless Digital Transformation: <span>We craft websites that redefine your online presence.</span></li>
                                <li data-reveal="left">Responsive Design Excellence: <span>Your website, accessible and engaging on any device.</span></li>
                            </ul> */}
                            <Link to="about-us" className="ctBtn ct-primery-btn" data-reveal="zoom">Explore More <ArrowUpRight className="icon" /></Link>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
        <section className="whyUsSec" aria-labelledby="why-choose-title">
          <Container>
            <Row>
              <Col>
                <div className="whyHead">
                  <div className='sectionHead'>
                    <div className="tag" data-reveal="up">Beneftis</div>
                    <h2 id="why-choose-title" data-reveal="up">Why Choose <span>Codetrios?</span></h2>
                    <p className='halfWidth' data-reveal="up">At Codetrios, our work doesn’t stop at launch. We provide continuous website maintenance, updates, security monitoring, and performance optimization to ensure long-term success.</p>
                  </div>
                  <div className="benefitGrid">
                    {whyChooseData.map((item, index) =>{
                      const IconComponent = item.icon;
                      return(
                        <div className="benefitCard" key={index} data-reveal="up">
                          <div className="cardTop">
                            <div className="iconWrap">
                              <IconComponent aria-hidden="true" />
                            </div>
                          </div>
                          <h3>{item.title}</h3>
                          <p>{item.content}</p>
                        </div>
                      )
                    })}
                    <div className="projectBtn" data-reveal="zoom">
                      <button type='button' onClick={formOpenHandler} className="ctBtn ct-primery-btn">Start A Project Now <ArrowUpRight className="icon" /></button>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        {isOPen && 
            <div className="formPop">
                <div className="formElem">
                    <button type='button' onClick={formCloseHandler} className="closeBtn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-x preview-icon"><path vectorEffect="non-scaling-stroke" d="M18 6 6 18"/><path vectorEffect="non-scaling-stroke" d="m6 6 12 12"/></svg>
                    </button>
                    <ContactUs onSuccess={formCloseHandler} />
                </div>
            </div>
        }
      </div>
    )
}

export default AboutUs;