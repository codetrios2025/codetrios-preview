import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Globe,
  MessageCircle,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  Bell,
  Palette,
  ShieldCheck,
  GraduationCap,
  Stethoscope,
  BriefcaseBusiness,
  Check,
  Clock3,
  Database,
  Settings2,
  Download,
  Code2,
  Sparkles,
  ChevronDown,  ChevronLeft,ChevronRight,X,Maximize2,
} from "lucide-react";

import "./AIChatbotSaaS.css";

import PLATFORM_PITCH from '../../../../assets/pdf/ai-chatbot-platform-pitch.pdf'
import SEO from "../../../SEO/websiteMeta";
import SchemaGraph from "../../../SEO/Schema/SchemaGraph";

const PLATFORM_URL = "https://chatbot.codetrios.com/";
const PAGE_TITLE =
  "AI Chatbot for Websites | CodeTrios AI Chatbot";

const PAGE_DESCRIPTION =
  "Add an AI chatbot to your website with CodeTrios. Answer visitor questions using your website content and manage customer enquiries from one platform.";

const PAGE_URL =
  "https://www.codetrios.com/ai-chatbot-saas";

const features = [
  {
    icon: Globe,
    title: "Automatic Website Scanning",
    description:
      "The AI chatbot scans your website pages and uses their content to answer visitor questions.",
  },
  {
    icon: MessageCircle,
    title: "AI-Powered Answers",
    description:
      "Visitors can ask questions in a natural way and get answers based on the information on your website.",
  },
  {
    icon: ClipboardList,
    title: "Custom Enquiry Forms",
    description:
      "Create forms with your own text fields, phone numbers, email fields and dropdown options.",
  },
  {
    icon: Database,
    title: "Lead Management",
    description:
      "View enquiries in one place and track their status from New to Contacted and Resolved.",
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Export",
    description:
      "Download enquiry records in Excel format, with columns based on your custom form fields.",
  },
  {
    icon: FileText,
    title: "FAQ & Word Export",
    description:
      "Edit chatbot answers, manage frequently asked questions and export your Q&A content to Word.",
  },
];

const industries = [
  {
    icon: GraduationCap,
    title: "Schools & Colleges",
    description:
      "Collect admission enquiries with student details, parent contact numbers, class selection and other relevant information.",
    fields: ["Student details", "Parent mobile number", "Class selection"],
  },
  {
    icon: BriefcaseBusiness,
    title: "IT Companies & Agencies",
    description:
      "Understand business requirements with enquiry forms for company details, services, project scope and estimated budget.",
    fields: ["Business email", "Company name", "Service requirements"],
  },
  {
    icon: Stethoscope,
    title: "Clinics & Other Businesses",
    description:
      "Collect customer or patient enquiries using forms customised for your business and its services.",
    fields: ["Name and contact", "Department selection", "Appointment preference"],
  },
];

const steps = [
  {
    number: "01",
    icon: Globe,
    title: "Add Your Website",
    description:
      "Enter your website so the platform can scan its available pages and content.",
  },
  {
    number: "02",
    icon: Bot,
    title: "Build Your AI Knowledge",
    description:
      "The platform uses your website content to prepare answers for common visitor questions.",
  },
  {
    number: "03",
    icon: Settings2,
    title: "Customise Your Enquiry Form",
    description:
      "Choose a form preset or add fields that match the information your business needs.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Add the Chatbot to Your Website",
    description:
      "Copy the embed script and add the chatbot widget to your website.",
  },
];

const faqs = [
  {
    question: "What is CodeTrios AI Chatbot?",
    answer:
      "CodeTrios AI Chatbot is an AI-powered website assistant that uses your website content to answer visitor questions. It also helps you collect and manage enquiries through customised forms.",
  },
  {
    question: "How does the chatbot answer visitor questions?",
    answer:
      "The platform scans your website content and uses that information as its knowledge source. Visitors can ask questions through the chatbot and receive answers based on your website information.",
  },
  {
    question: "Can I customise the enquiry form?",
    answer:
      "Yes. You can customise form titles, text fields, phone and email fields, dropdown options and other fields according to your business requirements.",
  },
  {
    question: "Can I use different enquiry forms for my industry?",
    answer:
      "Yes. The platform includes form presets for schools and colleges, IT companies and agencies, clinics, and other businesses. You can also customise the fields.",
  },
  {
    question: "How can I manage and export enquiries?",
    answer:
      "You can view enquiries in the client portal, track their status, and export lead records to Excel. You can also export FAQ and Q&A content to Word.",
  },
  {
    question: "How do I add the chatbot to my website?",
    answer:
      "After setting up your chatbot, copy the provided embed script and add it to your website. The platform describes support for websites built with WordPress, React or HTML.",
  },
  {
    question: "Does CodeTrios AI Chatbot offer a free trial?",
    answer:
      "Yes. The platform offers a 7-day free trial. The trial includes access to the platform features described in the subscription plan.",
  },
  {
    question: "Can I customise the chatbot with my brand?",
    answer:
      "Yes. White-label options let you use your brand logo, colour and custom greeting message on the chatbot widget.",
  },
];

const plans = [
  {
    name: "Monthly",
    duration: "1 Month",
    price: "₹2,499",
    note: "Standard price",
  },
  {
    name: "Quarterly",
    duration: "3 Months",
    price: "₹6,747",
    oldPrice: "₹7,497",
    discount: "10% OFF",
  },
  {
    name: "Half-Yearly",
    duration: "6 Months",
    price: "₹12,745",
    oldPrice: "₹14,994",
    discount: "15% OFF",
  },
  {
    name: "Annual",
    duration: "12 Months",
    price: "₹23,990",
    oldPrice: "₹29,988",
    discount: "20% OFF",
  },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`saas-section-heading ${centered ? "is-centered" : ""}`}>
      <span className="saas-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

const breadcrumbs = [
  {
    name: "Home",
    url: "https://www.codetrios.com/",
  },
  {
    name: "AI Chatbot SaaS",
    url: PAGE_URL,
  },
];

function AIChatbotSaaS() {
  const [activeDashboardSlide, setActiveDashboardSlide] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const dashboardSlides = [
    {
      image: "/images/chatbot-dashboard/chatbot-screen-01.webp",
      title: "Manage Customer Enquiries",
      description:
        "View customer enquiries, contact details, requirements and update lead status.",
    },
    {
      image: "/images/chatbot-dashboard/chatbot-screen-02.webp",
      title: "Train Your AI Chatbot",
      description:
        "Manage FAQs and Q&A content to keep your chatbot responses relevant.",
    },
    {
      image: "/images/chatbot-dashboard/chatbot-screen-03.webp",
      title: "Customise Branding & Forms",
      description:
        "Personalise chatbot appearance, greeting messages and enquiry form fields.",
    },
    {
      image: "/images/chatbot-dashboard/chatbot-screen-04.webp",
      title: "Easy Website Integration",
      description:
        "Copy your embed script and integrate the chatbot into your website.",
    },
    {
      image: "/images/chatbot-dashboard/chatbot-screen-05.webp",
      title: "Manage Your Client Portal",
      description:
        "Access your chatbot tools and manage your content from one dedicated dashboard.",
    },
  ];
  const showPreviousSlide = () => {
  setActiveDashboardSlide((prev) =>
    prev === 0 ? dashboardSlides.length - 1 : prev - 1
  );
};

const showNextSlide = () => {
  setActiveDashboardSlide((prev) =>
    prev === dashboardSlides.length - 1 ? 0 : prev + 1
  );
};
useEffect(() => {
  if (!isLightboxOpen) return;

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setIsLightboxOpen(false);
    }

    if (event.key === "ArrowRight") {
      showNextSlide();
    }

    if (event.key === "ArrowLeft") {
      showPreviousSlide();
    }
  };

  document.addEventListener("keydown", handleKeyDown);
  document.body.style.overflow = "hidden";

  return () => {
    document.removeEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "";
  };
}, [isLightboxOpen]);
  return (
    <>
      <SEO page="ai-chatbot-saas" />
      <SchemaGraph
        pageType="software"

        // WebPage Schema
        pageName={PAGE_TITLE}
        pageDescription={PAGE_DESCRIPTION}
        pageUrl={PAGE_URL}

        // SoftwareApplication Schema
        softwareName="CodeTrios AI Chatbot"
        softwareDescription={PAGE_DESCRIPTION}
        softwareUrl={PLATFORM_URL}
        softwareCategory="BusinessApplication"
        operatingSystem="Web"

        // Breadcrumb Schema
        breadcrumbs={breadcrumbs}

        // FAQ Schema
        faqs={faqs}
      />
      <main className="ai-saas-page">
        {/* 1. HERO */}
        <section className="saas-hero">
          <div className="saas-hero-glow saas-hero-glow-one" />
          <div className="saas-hero-glow saas-hero-glow-two" />

          <div className="saas-container saas-hero-grid">
            <div className="saas-hero-content">
              <span className="saas-eyebrow">
                <Sparkles size={15} />
                CODETRIOS AI CHATBOT PLATFORM
              </span>

              <h1>
                Turn Website Visitors Into
                <span> More Business Enquiries</span>
              </h1>

              <p className="saas-hero-description">
                Give your website visitors quick answers with an AI chatbot.
                Collect enquiries through custom forms and manage leads from one
                simple dashboard.
              </p>

              <div className="saas-hero-actions">
                <a
                  href="/contact-us"
                  rel="noopener noreferrer"
                  className="saas-btn saas-btn-primary"
                >
                  Discuss Your Project
                  <ArrowUpRight size={18} />
                </a>

                <a href="#saas-features" className="saas-btn saas-btn-outline">
                  Explore Features
                  <ArrowRight size={17} />
                </a>
              </div>

              <div className="saas-hero-points">
                <span>
                  <Check size={16} /> Website-based answers
                </span>
                <span>
                  <Check size={16} /> Custom enquiry forms
                </span>
                <span>
                  <Check size={16} /> Lead management
                </span>
              </div>
            </div>

            
          </div>
        </section>

        {/* 2. PROBLEM / SOLUTION */}
        <section className="saas-section saas-problem-section">
          <div className="saas-container">
            <SectionHeading
              eyebrow="A BETTER WEBSITE EXPERIENCE"
              title="Don't Let Website Visitors Leave with Unanswered Questions"
              description="Visitors may leave when they cannot find the information they need or do not know how to contact your business. CodeTrios AI Chatbot helps make those conversations easier."
              centered
            />

            <div className="saas-problem-grid">
              <article className="saas-problem-card saas-problem-muted">
                <div className="saas-card-icon saas-icon-red">
                  <Clock3 size={23} />
                </div>
                <h3>Without an AI Chatbot</h3>
                <ul>
                  <li>Visitors may struggle to find the right information.</li>
                  <li>Basic forms may not collect the details your team needs.</li>
                  <li>Enquiries can become difficult to organise and follow up.</li>
                </ul>
              </article>

              <article className="saas-problem-card saas-problem-highlight">
                <div className="saas-card-icon saas-icon-blue">
                  <Bot size={23} />
                </div>
                <h3>With CodeTrios AI Chatbot</h3>
                <ul>
                  <li>Visitors can ask questions about your website content.</li>
                  <li>Custom forms help collect relevant enquiry details.</li>
                  <li>Your team can manage and export enquiries from one place.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 3. FEATURES */}
        <section className="saas-section saas-features-section" id="saas-features">
          <div className="saas-container">
            <SectionHeading
              eyebrow="PLATFORM FEATURES"
              title="Everything You Need to Answer, Collect and Manage Enquiries"
              description="From website-based answers to lead exports, manage important visitor interactions with one platform."
              centered
            />

            <div className="saas-feature-grid">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article className="saas-feature-card" key={feature.title}>
                    <div className="saas-feature-icon">
                      <Icon size={23} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. INDUSTRY FORMS */}
        <section className="saas-section saas-industry-section">
          <div className="saas-container">
            <SectionHeading
              eyebrow="FOR DIFFERENT BUSINESS NEEDS"
              title="Enquiry Forms That Match Your Industry"
              description="Every business needs different information. Create enquiry forms with fields that suit the way your organisation works."
              centered
            />

            <div className="saas-industry-grid">
              {industries.map((industry) => {
                const Icon = industry.icon;

                return (
                  <article className="saas-industry-card" key={industry.title}>
                    <div className="saas-industry-icon">
                      <Icon size={25} />
                    </div>

                    <h3>{industry.title}</h3>
                    <p>{industry.description}</p>

                    <ul>
                      {industry.fields.map((field) => (
                        <li key={field}>
                          <Check size={16} />
                          {field}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <p className="saas-industry-note">
              You can also add and customise fields to match your own enquiry
              process.
            </p>
          </div>
        </section>

{/* 5. CLIENT PORTAL */}
<section className="saas-section saas-dashboard-section">
  <div className="saas-container saas-dashboard-grid">

    {/* LEFT CONTENT */}
    <div className="saas-dashboard-content">

      <span className="saas-eyebrow">
        YOUR CLIENT PORTAL
      </span>

      <h2>
        Everything You Need, In One Simple Dashboard
      </h2>

      <p>
        Use the CodeTrios client portal to manage incoming enquiries,
        update your chatbot content and customise your chatbot
        from one dedicated workspace.
      </p>

      <div className="saas-dashboard-list">

        <div>
          <span className="saas-list-icon">
            <ClipboardList size={19} />
          </span>
          <div>
            <strong>Track enquiry status</strong>
            <p>Organise leads as New, Contacted or Resolved.</p>
          </div>
        </div>

        <div>
          <span className="saas-list-icon">
            <FileSpreadsheet size={19} />
          </span>
          <div>
            <strong>Export leads to Excel</strong>
            <p>Download enquiry details in .xls format.</p>
          </div>
        </div>

        <div>
          <span className="saas-list-icon">
            <FileText size={19} />
          </span>
          <div>
            <strong>Edit and export FAQs</strong>
            <p>Update answers and export your Q&A content to Word.</p>
          </div>
        </div>

        <div>
          <span className="saas-list-icon">
            <Palette size={19} />
          </span>
          <div>
            <strong>Customise your chatbot</strong>
            <p>Update form fields, colours, contact details and greeting.</p>
          </div>
        </div>

      </div>

      <a
        href={PLATFORM_PITCH}
        target="_blank"
        rel="noopener noreferrer"
        className="saas-text-link"
      >
        Explore the Platform <ArrowUpRight size={18} />
      </a>

    </div>

    {/* RIGHT SIDE - ACTUAL DASHBOARD SCREENSHOTS */}
    <div className="saas-dashboard-visual">

      <div className="saas-screenshot-slider">

        <div className="saas-screenshot-topbar">
          <span className="saas-preview-label">
            <span className="saas-preview-dot" />
            CLIENT PORTAL PREVIEW
          </span>

          <span className="saas-preview-count">
            {String(activeDashboardSlide + 1).padStart(2, "0")} / 05
          </span>
        </div>

        <div className="saas-screenshot-frame">
          <img
            key={dashboardSlides[activeDashboardSlide].image}
            src={dashboardSlides[activeDashboardSlide].image}
            alt={dashboardSlides[activeDashboardSlide].title}
            className="saas-dashboard-screenshot"
            loading="lazy"
            onClick={() => setIsLightboxOpen(true)}
            title="Click to view full screenshot"
          />

          <button
            type="button"
            className="saas-zoom-button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="View screenshot in full size"
          >
            <Maximize2 size={17} />
          </button>

          <button
            type="button"
            className="saas-slider-arrow saas-slider-prev"
            onClick={showPreviousSlide}
            aria-label="Previous dashboard screenshot"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            className="saas-slider-arrow saas-slider-next"
            onClick={showNextSlide}
            aria-label="Next dashboard screenshot"
          >
            <ChevronRight size={21} />
          </button>
        </div>

        <div className="saas-screenshot-caption">
          <div>
            <span className="saas-slide-step">
              STEP {String(activeDashboardSlide + 1).padStart(2, "0")}
            </span>

            <h3>
              {dashboardSlides[activeDashboardSlide].title}
            </h3>

            <p>
              {dashboardSlides[activeDashboardSlide].description}
            </p>
          </div>
        </div>

        <div
          className="saas-slider-dots"
          aria-label="Choose dashboard screenshot"
        >
          {dashboardSlides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              className={
                activeDashboardSlide === index ? "active" : ""
              }
              onClick={() => setActiveDashboardSlide(index)}
              aria-label={`Show screenshot ${index + 1}`}
              aria-current={
                activeDashboardSlide === index ? "true" : undefined
              }
            />
          ))}
        </div>

      </div>

    </div>

  </div>
     {/* FULL SCREEN SCREENSHOT PREVIEW */}
        {isLightboxOpen && (
          <div
            className="saas-lightbox"
            onClick={() => setIsLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Client portal screenshot preview"
          >
            <div
              className="saas-lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              {/* TOP BAR */}
              <div className="saas-lightbox-header">
                <div>
                  <span>CLIENT PORTAL PREVIEW</span>
                  <h3>
                    {dashboardSlides[activeDashboardSlide].title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close preview"
                  className="saas-lightbox-close"
                >
                  <X size={23} />
                </button>
              </div>

              {/* LARGE IMAGE */}
              <div className="saas-lightbox-image-wrap">
                <button
                  type="button"
                  className="saas-lightbox-arrow saas-lightbox-prev"
                  onClick={showPreviousSlide}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={27} />
                </button>

                <img
                  key={dashboardSlides[activeDashboardSlide].image}
                  src={dashboardSlides[activeDashboardSlide].image}
                  alt={dashboardSlides[activeDashboardSlide].title}
                  className="saas-lightbox-image"
                />

                <button
                  type="button"
                  className="saas-lightbox-arrow saas-lightbox-next"
                  onClick={showNextSlide}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={27} />
                </button>
              </div>

              {/* FOOTER */}
              <div className="saas-lightbox-footer">
                <p>
                  {dashboardSlides[activeDashboardSlide].description}
                </p>

                <span>
                  {activeDashboardSlide + 1} / {dashboardSlides.length}
                </span>
              </div>

              {/* NAVIGATION DOTS */}
              <div className="saas-lightbox-dots">
                {dashboardSlides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    className={
                      activeDashboardSlide === index ? "active" : ""
                    }
                    onClick={() => setActiveDashboardSlide(index)}
                    aria-label={`View screenshot ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
</section>

        {/* 6. HOW IT WORKS */}
        <section className="saas-section saas-steps-section">
          <div className="saas-container">
            <SectionHeading
              eyebrow="SIMPLE SETUP"
              title="Set Up Your Website AI Chatbot in Four Steps"
              description="Get started with your website content, customise the enquiry form and add the chatbot widget to your website."
              centered
            />

            <div className="saas-steps-grid">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <article className="saas-step-card" key={step.number}>
                    <div className="saas-step-top">
                      <span>{step.number}</span>
                      <Icon size={23} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="saas-compatibility">
              <Code2 size={19} />
              <span>
                The platform provides an embed script for websites built with
                WordPress, React or HTML.
              </span>
            </div>
          </div>
        </section>

        {/* 7. TRUST / SECURITY */}
        <section className="saas-trust-section">
          <div className="saas-container saas-trust-grid">
            <div>
              <span className="saas-eyebrow">SECURITY & CUSTOMISATION</span>
              <h2>Designed to Work Alongside Your Website</h2>
              <p>
                The platform includes controls designed to protect your chatbot
                setup and help it fit into your website.
              </p>
            </div>

            <div className="saas-trust-points">
              <div>
                <ShieldCheck size={21} />
                <span>
                  <strong>Domain Whitelisting</strong>
                  <small>Restrict the widget to authorised domains.</small>
                </span>
              </div>
              <div>
                <Database size={21} />
                <span>
                  <strong>Organisation-Level Data Separation</strong>
                  <small>Separate organisation data with unique API keys.</small>
                </span>
              </div>
              <div>
                <Code2 size={21} />
                <span>
                  <strong>Widget Isolation</strong>
                  <small>Shadow DOM helps reduce CSS and JavaScript conflicts.</small>
                </span>
              </div>
              <div>
                <ShieldCheck size={21} />
                <span>
                  <strong>Input Validation</strong>
                  <small>Input sanitisation for dynamic form submissions.</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 8. PRICING */}
        <section className="saas-section saas-pricing-section" id="saas-pricing">
          <div className="saas-container">
            <SectionHeading
              eyebrow="SIMPLE SUBSCRIPTION PLANS"
              title="Start with a 7-Day Free Trial"
              description="Try the platform before choosing a billing duration. All paid plans include the same platform features."
              centered
            />

            <div className="saas-trial-card">
              <div>
                <span className="saas-trial-label">FREE TRIAL</span>
                <h3>7 Days Free</h3>
                <p>
                  Explore the AI website crawler, custom enquiry forms, lead
                  management, exports and chatbot widget.
                </p>
              </div>
              <a
                href="/contact-us"
                rel="noopener noreferrer"
                className="saas-btn saas-btn-primary"
              >
                Start Free Trial <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="saas-pricing-heading">
              <h3>Choose Your Billing Duration</h3>
              <p>Longer billing cycles include additional savings.</p>
            </div>

            <div className="saas-pricing-grid">
              {plans.map((plan) => (
                <article className="saas-price-card" key={plan.name}>
                  <h4>{plan.name}</h4>
                  <span className="saas-plan-duration">{plan.duration}</span>
                  <div className="saas-plan-price">{plan.price}</div>

                  {plan.oldPrice ? (
                    <div className="saas-plan-discount">
                      <del>{plan.oldPrice}</del>
                      <span>{plan.discount}</span>
                    </div>
                  ) : (
                    <span className="saas-plan-standard">{plan.note}</span>
                  )}

                  <a
                    href="/contact-us"
                    rel="noopener noreferrer"
                    className="saas-price-link"
                  >
                    Get Started <ArrowUpRight size={16} />
                  </a>
                </article>
              ))}
            </div>

            <p className="saas-pricing-note">
              All plans include the same platform features. Prices are shown in
              INR. Please confirm applicable taxes and final billing details on
              the platform before subscribing.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="saas-section saas-faq-section" id="saas-faq">
          <div className="saas-container saas-faq-layout">
            <div className="saas-faq-intro">
              <span className="saas-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
              <h2>Questions About CodeTrios AI Chatbot?</h2>
              <p>
                Find answers about website scanning, chatbot setup, enquiry
                forms, lead management and subscriptions.
              </p>
              <a
                href={PLATFORM_PITCH} 
                target="_blank"
                rel="noopener noreferrer"
                className="saas-text-link"
              >
                Visit the Platform <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="saas-faq-list">
              {faqs.map((faq) => (
                <details className="saas-faq-item" key={faq.question}>
                  <summary>
                    <span>{faq.question}</span>
                    <ChevronDown size={19} />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="saas-final-cta">
          <div className="saas-container">
            <span className="saas-eyebrow">GET STARTED TODAY</span>
            <h2>Make Every Website Conversation More Useful</h2>
            <p>
              Give visitors a better way to find information, submit enquiries
              and connect with your business. Start exploring CodeTrios AI
              Chatbot with a 7-day free trial.
            </p>
            <a
              href="/contact-us"
              rel="noopener noreferrer"
              className="saas-btn saas-btn-primary"
            >
              Start Your 7-Day Free Trial
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

     

    </>
  );
}

export default AIChatbotSaaS;