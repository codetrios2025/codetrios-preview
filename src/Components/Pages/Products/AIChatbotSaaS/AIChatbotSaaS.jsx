
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  ChevronDown,
  ChevronRight,
  Globe2,
  MessageCircle,
  MessageSquare,
  MousePointer2,
  Network,
  Search,
  Sparkles,
  Zap,
  Code2,
  ShieldCheck,
  RefreshCw,
  Send,
  Plus,
  Minus,
  Play,
} from "lucide-react";
import platformPdf from "../../../../assets/pdf/AI-Chatbot-SaaS-Platform-Pitch-Deck.pdf";
import "./AIChatbotSaaS.css";
import SchemaGraph from "../../../SEO/Schema/SchemaGraph";
const productUrl = "https://chatbot.codetrios.com/";

const features = [
  {
    number: "01",
    icon: Globe2,
    title: "Understands your website",
    description:
      "The chatbot reads your website content and uses that information as its knowledge source.",
    className: "feature-large",
    visual: "website",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI-powered answers",
    description:
      "Visitors can ask questions in natural language and receive answers based on your website information.",
    className: "",
    visual: "answers",
  },
  {
    number: "03",
    icon: MessageSquare,
    title: "Conversational experience",
    description:
      "Give website visitors a more natural way to explore your business information.",
    className: "",
    visual: "conversation",
  },
  {
    number: "04",
    icon: RefreshCw,
    title: "Knowledge-led responses",
    description:
      "Help visitors find relevant information without manually searching through multiple pages.",
    className: "feature-wide",
    visual: "knowledge",
  },
];

const workflow = [
  {
    number: "01",
    icon: Globe2,
    title: "Add your website",
    description:
      "Start with your website URL so the platform can read your available website content.",
  },
  {
    number: "02",
    icon: Search,
    title: "Build website knowledge",
    description:
      "Your website information becomes the knowledge source for answering visitor questions.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Visitors ask questions",
    description:
      "Visitors interact with the chatbot and ask questions about your business or services.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Get AI-powered answers",
    description:
      "The chatbot responds using the information available from your website content.",
  },
];

const faqs = [
  {
    question: "What is the CodeTrios AI Chatbot?",
    answer:
      "CodeTrios AI Chatbot is a website-focused AI chatbot platform. It reads website content and helps answer visitor questions using that information.",
  },
  {
    question: "How does the chatbot get information about my business?",
    answer:
      "The platform reads the content available on your website and uses it as a knowledge source for responding to visitor questions.",
  },
  {
    question: "Do I need to manually write every chatbot answer?",
    answer:
      "The platform is designed to answer questions using the website content it reads, rather than requiring you to manually prepare every possible question and answer.",
  },
  {
    question: "Can visitors ask questions in their own words?",
    answer:
      "Visitors can ask questions conversationally. The chatbot uses the available website information to provide relevant responses.",
  },
  {
    question: "Where can I explore the chatbot platform?",
    answer:
      "You can visit the CodeTrios AI Chatbot platform at chatbot.codetrios.com to explore the product.",
  },
];

const demoResponses = {
  services:
    "You can explore the services and information available on this website. Ask me about a specific service to learn more.",
  process:
    "I can help you find information about how the business works by using the content available on its website.",
  contact:
    "You can explore the website's contact information to find the available ways to get in touch.",
};

function SectionLabel({ children }) {
  return (
    <div className="saas-section-label">
      <span className="saas-label-dot" />
      {children}
    </div>
  );
}

function ChatbotPreview() {
  const [activeQuestion, setActiveQuestion] = useState("services");

  const questions = [
    { key: "services", label: "What services do you offer?" },
    { key: "process", label: "How does it work?" },
    { key: "contact", label: "How can I contact you?" },
  ];

  return (
    <div className="saas-chat-window">
      <div className="saas-chat-header">
        <div className="saas-chat-brand">
          <div className="saas-chat-avatar">
            <Bot size={20} />
          </div>
          <div>
            <strong>AI Assistant</strong>
            <span>
              <i /> Online preview
            </span>
          </div>
        </div>
        <span className="saas-chat-menu">•••</span>
      </div>

      <div className="saas-chat-body">
        <div className="saas-chat-date">CONVERSATION PREVIEW</div>

        <div className="saas-message saas-message-bot">
          <div className="saas-message-icon">
            <Sparkles size={15} />
          </div>
          <div className="saas-message-content">
            <span className="saas-message-name">AI Assistant</span>
            <p>
              Hi there! 👋 I'm here to help you explore the information on
              this website. What would you like to know?
            </p>
          </div>
        </div>

        <div className="saas-chat-question-list">
          <span>TRY ASKING</span>
          {questions.map((question) => (
            <button
              type="button"
              key={question.key}
              className={
                activeQuestion === question.key ? "active" : ""
              }
              onClick={() => setActiveQuestion(question.key)}
            >
              {question.label}
              <ArrowUpRight size={14} />
            </button>
          ))}
        </div>

        <div className="saas-message saas-message-user">
          <p>{questions.find((q) => q.key === activeQuestion)?.label}</p>
        </div>

        <div className="saas-message saas-message-bot saas-demo-answer">
          <div className="saas-message-icon">
            <Sparkles size={15} />
          </div>
          <div className="saas-message-content">
            <span className="saas-message-name">AI Assistant</span>
            <p>{demoResponses[activeQuestion]}</p>
            <span className="saas-demo-note">
              Illustrative interface preview
            </span>
          </div>
        </div>
      </div>

      <div className="saas-chat-input">
        <span>Ask a question...</span>
        <button type="button" aria-label="Demo preview only">
          <Send size={16} />
        </button>
      </div>
      <div className="saas-chat-powered">
        Powered by <strong>CodeTrios AI</strong>
      </div>
    </div>
  );
}

function WebsiteKnowledgeVisual() {
  return (
    <div className="saas-website-visual">
      <div className="saas-browser-bar">
        <div className="saas-browser-dots">
          <i />
          <i />
          <i />
        </div>
        <div className="saas-browser-address">
          <ShieldCheck size={12} />
          yourwebsite.com
        </div>
      </div>
      <div className="saas-website-content">
        <div className="saas-website-sidebar">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="saas-website-lines">
          <div className="saas-skeleton-title" />
          <div className="saas-skeleton-line" />
          <div className="saas-skeleton-line short" />
          <div className="saas-skeleton-card">
            <div />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="saas-reading-status">
        <span className="saas-status-icon">
          <Check size={13} />
        </span>
        <div>
          <strong>Website content</strong>
          <small>Knowledge source preview</small>
        </div>
        <span className="saas-status-live">READY</span>
      </div>
    </div>
  );
}

export default function AIChatbotSaaS() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
        <SchemaGraph
            pageType="software"
            pageName="CodeTrios AI Chatbot SaaS"
            pageDescription="AI chatbot software that reads website content and answers visitor questions."
            pageUrl="https://www.codetrios.com/ai-chatbot-saas"

            softwareName="CodeTrios AI Chatbot"
            softwareDescription="An AI-powered website chatbot that uses website content to answer visitor questions."
            softwareUrl="https://chatbot.codetrios.com/"
            softwareCategory="BusinessApplication"
            operatingSystem="Web"

            breadcrumbs={[
                { name: "Home", url: "https://www.codetrios.com/" },
                { name: "Products", url: "https://www.codetrios.com/products" },
                {
                name: "AI Chatbot SaaS",
                url: "https://www.codetrios.com/ai-chatbot-saas",
                },
            ]}

            faqs={faqs}
            />
        <main className="ai-saas-page">
        <Helmet>
            <title>AI Chatbot SaaS Platform for Websites | CodeTrios</title>
            <meta
            name="description"
            content="Explore CodeTrios AI Chatbot, a website-focused AI chatbot platform that reads your website content and answers visitor questions."
            />
            <link
            rel="canonical"
            href="https://www.codetrios.com/ai-chatbot-saas"
            />
            <meta name="robots" content="index, follow" />
        </Helmet>

        {/* HERO */}
        <section className="saas-hero">
            <div className="saas-hero-grid" />
            <div className="saas-hero-glow saas-glow-one" />
            <div className="saas-hero-glow saas-glow-two" />

            <div className="container saas-container">
            <div className="saas-hero-layout">
                <div className="saas-hero-content">
                <div className="saas-eyebrow">
                    <span className="saas-eyebrow-icon">
                    <Sparkles size={14} />
                    </span>
                    INTRODUCING CODETRIOS AI CHATBOT
                </div>

                <h1>
                    Your Website.
                    <br />
                    <span>Smarter Conversations.</span>
                </h1>

                <p className="saas-hero-description">
                    Turn your website content into an AI-powered knowledge
                    experience. Help visitors ask questions and discover
                    information through natural conversations.
                </p>

                <div className="saas-hero-actions">
                    <a href={platformPdf} target="_blank" rel="noopener noreferrer" className="saas-btn saas-btn-primary">
                    Explore AI Chatbot <ArrowUpRight size={17} /></a>
                    <a href="/contact-us" className="saas-btn saas-btn-outline">Talk to CodeTrios<ArrowRight size={17} /></a>
                </div>

                {/* <div className="saas-hero-trust">
                    <div className="saas-trust-icon">
                    <Globe2 size={16} />
                    </div>
                    <span>
                    Built around your website content
                    </span>
                </div> */}
                </div>

                {/* <div className="saas-hero-product">
                <div className="saas-product-orbit saas-orbit-one" />
                <div className="saas-product-orbit saas-orbit-two" />

                <div className="saas-floating-tag saas-tag-top">
                    <span className="saas-tag-icon">
                    <BrainCircuit size={16} />
                    </span>
                    <span>
                    <strong>Website knowledge</strong>
                    <small>AI-powered experience</small>
                    </span>
                </div>

                <ChatbotPreview />

                <div className="saas-floating-tag saas-tag-bottom">
                    <span className="saas-tag-icon">
                    <MessageCircle size={16} />
                    </span>
                    <span>
                    <strong>Natural conversations</strong>
                    <small>Ask. Explore. Discover.</small>
                    </span>
                </div>
                </div> */}
            </div>
            </div>
        </section>

        {/* INTRO STRIP */}
        <section className="saas-intro-strip">
            <div className="container saas-container">
            <div className="saas-intro-inner">
                <span>
                <Zap size={16} /> WEBSITE KNOWLEDGE
                </span>
                <i />
                <span>
                <MessageCircle size={16} /> AI CONVERSATIONS
                </span>
                <i />
                <span>
                <Sparkles size={16} /> SMARTER DISCOVERY
                </span>
            </div>
            </div>
        </section>

        {/* PROBLEM / SOLUTION */}
        <section className="saas-problem-section saas-section">
            <div className="container saas-container">
            <div className="saas-centered-heading">
                <SectionLabel>THE EXPERIENCE</SectionLabel>
                <h2>
                Don't make visitors
                <br />
                <span>search for every answer.</span>
                </h2>
                <p>
                Your website already contains valuable information. Give
                visitors a conversational way to explore it.
                </p>
            </div>

            <div className="saas-problem-layout">
                <div className="saas-problem-card">
                <div className="saas-card-topline">
                    <span className="saas-card-symbol saas-symbol-muted">
                    <Search size={19} />
                    </span>
                    <span className="saas-card-kicker">THE TRADITIONAL WAY</span>
                </div>
                <h3>Visitors search. Click. Search again.</h3>
                <div className="saas-search-flow">
                    <div>
                    <Search size={16} />
                    <span>Open a website page</span>
                    <ChevronRight size={15} />
                    </div>
                    <div>
                    <Search size={16} />
                    <span>Look through the content</span>
                    <ChevronRight size={15} />
                    </div>
                    <div>
                    <Search size={16} />
                    <span>Try another page</span>
                    <ChevronRight size={15} />
                    </div>
                </div>
                <p className="saas-card-footnote">
                    Finding information can take multiple steps.
                </p>
                </div>

                <div className="saas-problem-arrow">
                <ArrowRight size={24} />
                </div>

                <div className="saas-solution-card">
                <div className="saas-card-topline">
                    <span className="saas-card-symbol saas-symbol-bright">
                    <Sparkles size={19} />
                    </span>
                    <span className="saas-card-kicker">THE AI WAY</span>
                </div>
                <h3>Ask a question. Discover an answer.</h3>
                <div className="saas-solution-chat">
                    <div className="saas-mini-user">
                    Where can I find the information I need?
                    </div>
                    <div className="saas-mini-bot">
                    <Sparkles size={15} />
                    <span>
                        Ask me anything about this website. I'll help you explore
                        its content.
                    </span>
                    </div>
                </div>
                <p className="saas-card-footnote">
                    A more conversational way to explore website information.
                </p>
                </div>
            </div>
            </div>
        </section>

        {/* FEATURES */}
        <section className="saas-features-section saas-section">
            <div className="container saas-container">
            <div className="saas-section-heading-row">
                <div>
                <SectionLabel>PRODUCT CAPABILITIES</SectionLabel>
                <h2>
                    Your website content.
                    <br />
                    <span>A smarter way to explore.</span>
                </h2>
                </div>
                <p>
                Bring your website information into a conversational
                experience that makes discovery feel more natural.
                </p>
            </div>

            <div className="saas-feature-grid">
                {features.map((feature) => {
                const Icon = feature.icon;

                return (
                    <article
                    className={`saas-feature-card ${feature.className}`}
                    key={feature.number}
                    >
                    <div className="saas-feature-card-top">
                        <span className="saas-feature-icon">
                        <Icon size={21} />
                        </span>
                        <span className="saas-feature-number">
                        {feature.number}
                        </span>
                    </div>

                    <div className="saas-feature-copy">
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>

                    {feature.visual === "website" && <WebsiteKnowledgeVisual />}

                    {feature.visual === "answers" && (
                        <div className="saas-answer-visual">
                        <div className="saas-answer-question">
                            <span>QUESTION</span>
                            <p>What does this website offer?</p>
                        </div>
                        <div className="saas-answer-response">
                            <Sparkles size={16} />
                            <div>
                            <span>AI RESPONSE</span>
                            <div className="saas-answer-line" />
                            <div className="saas-answer-line short" />
                            </div>
                        </div>
                        </div>
                    )}

                    {feature.visual === "conversation" && (
                        <div className="saas-conversation-visual">
                        <div className="saas-conversation-bubble">
                            Hi! How can I help you today?
                        </div>
                        <div className="saas-conversation-bubble user">
                            I want to know more.
                        </div>
                        <div className="saas-typing">
                            <i />
                            <i />
                            <i />
                        </div>
                        </div>
                    )}

                    {feature.visual === "knowledge" && (
                        <div className="saas-knowledge-visual">
                        <div className="saas-knowledge-node main">
                            <Globe2 size={19} />
                            <span>Website content</span>
                        </div>
                        <div className="saas-knowledge-connector">
                            <i />
                            <i />
                            <i />
                        </div>
                        <div className="saas-knowledge-node result">
                            <BrainCircuit size={19} />
                            <span>AI-powered answers</span>
                        </div>
                        </div>
                    )}
                    </article>
                );
                })}
            </div>
            </div>
        </section>

        {/* HOW IT WORKS */}
        <section
            className="saas-workflow-section saas-section"
            id="how-it-works"
        >
            <div className="container saas-container">
            <div className="saas-centered-heading">
                <SectionLabel>SIMPLE WORKFLOW</SectionLabel>
                <h2>
                From website content
                <br />
                <span>to AI conversations.</span>
                </h2>
                <p>
                A straightforward journey that connects your website
                information with visitor questions.
                </p>
            </div>

            <div className="saas-workflow">
                <div className="saas-workflow-line" />
                {workflow.map((step) => {
                const Icon = step.icon;

                return (
                    <article className="saas-workflow-step" key={step.number}>
                    <div className="saas-workflow-number">{step.number}</div>
                    <div className="saas-workflow-icon">
                        <Icon size={23} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    </article>
                );
                })}
            </div>
            </div>
        </section>

        {/* INTERACTIVE DEMO */}
        <section className="saas-demo-section saas-section">
            <div className="container saas-container">
            <div className="saas-demo-panel">
                <div className="saas-demo-copy">
                <SectionLabel>SEE THE EXPERIENCE</SectionLabel>
                <h2>
                    A conversation
                    <br />
                    <span>instead of a search.</span>
                </h2>
                <p>
                    Explore this illustrative chatbot interface. Select a sample
                    question and see how a conversational experience can look
                    on a website.
                </p>

                <a href={platformPdf} target="_blank" rel="noopener noreferrer" className="saas-btn saas-btn-primary">
                    Explore Ai Chatbot
                    <ArrowUpRight size={17} />
                </a>

                <div className="saas-demo-disclaimer">
                    <ShieldCheck size={15} />
                    <span>
                    This is an illustrative UI preview, not a live chatbot
                    connection.
                    </span>
                </div>
                </div>

                <div className="saas-demo-window">
                <div className="saas-demo-window-bar">
                    <div className="saas-browser-dots">
                    <i />
                    <i />
                    <i />
                    </div>
                    <span>CHATBOT PREVIEW</span>
                    <span className="saas-demo-window-status">DEMO</span>
                </div>
                <ChatbotPreview />
                </div>
            </div>
            </div>
        </section>

        {/* USE CASES */}
        <section className="saas-usecases-section saas-section">
            <div className="container saas-container">
            <div className="saas-section-heading-row">
                <div>
                <SectionLabel>WHERE IT FITS</SectionLabel>
                <h2>
                    Make your website
                    <br />
                    <span>more conversational.</span>
                </h2>
                </div>
                <p>
                A website-focused chatbot can help visitors explore
                information across different types of websites.
                </p>
            </div>

            <div className="saas-usecase-grid">
                <article className="saas-usecase-card">
                <div className="saas-usecase-icon">
                    <Globe2 size={22} />
                </div>
                <span>01 / BUSINESS WEBSITES</span>
                <h3>Business information</h3>
                <p>
                    Help visitors explore the information published on your
                    business website.
                </p>
                <ArrowUpRight size={19} />
                </article>

                <article className="saas-usecase-card">
                <div className="saas-usecase-icon">
                    <Code2 size={22} />
                </div>
                <span>02 / SERVICE WEBSITES</span>
                <h3>Service discovery</h3>
                <p>
                    Give visitors a conversational way to learn about the
                    services described on your website.
                </p>
                <ArrowUpRight size={19} />
                </article>

                <article className="saas-usecase-card">
                <div className="saas-usecase-icon">
                    <MessageSquare size={22} />
                </div>
                <span>03 / INFORMATION WEBSITES</span>
                <h3>Content exploration</h3>
                <p>
                    Make it easier for visitors to ask questions about the
                    information your website contains.
                </p>
                <ArrowUpRight size={19} />
                </article>
            </div>
            </div>
        </section>

        {/* CTA */}
        <section className="saas-final-cta">
            <div className="saas-cta-grid" />
            <div className="container saas-container">
            <div className="saas-cta-content">
                <div className="saas-cta-icon">
                <Bot size={28} />
                <span />
                </div>
                <SectionLabel>START EXPLORING</SectionLabel>
                <h2>
                Let your website
                <br />
                <span>start a conversation.</span>
                </h2>
                <p>
                Explore CodeTrios AI Chatbot and discover a more conversational
                way for visitors to interact with your website content.
                </p>
                <div className="saas-cta-actions">
                <a href={platformPdf} target="_blank" rel="noopener noreferrer"className="saas-btn saas-btn-primary">
                    Explore AI Chatbot<ArrowUpRight size={17} />
                </a>
                <a href="/contact-us" className="saas-btn saas-btn-outline">Talk to CodeTrios<ArrowRight size={17} /></a>
                </div>
            </div>
            </div>
        </section>

        {/* FAQ */}
        <section className="saas-faq-section saas-section">
            <div className="container saas-container">
            <div className="saas-faq-layout">
                <div className="saas-faq-heading">
                <SectionLabel>HAVE QUESTIONS?</SectionLabel>
                <h2>
                    Frequently
                    <br />
                    <span>asked questions.</span>
                </h2>
                <p>
                    Learn more about the CodeTrios AI Chatbot platform.
                </p>
                <a
                    href={productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="saas-faq-link"
                >
                    Explore the platform <ArrowUpRight size={16} />
                </a>
                </div>

                <div className="saas-faq-list">
                {faqs.map((faq, index) => {
                    const isOpen = openFaq === index;

                    return (
                    <div
                        className={`saas-faq-item ${isOpen ? "active" : ""}`}
                        key={faq.question}
                    >
                        <button
                        type="button"
                        className="saas-faq-question"
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                        aria-expanded={isOpen}
                        >
                        <span>
                            <small>0{index + 1}</small>
                            {faq.question}
                        </span>
                        {isOpen ? (
                            <Minus size={18} />
                        ) : (
                            <Plus size={18} />
                        )}
                        </button>
                        {isOpen && (
                        <div className="saas-faq-answer">
                            <p>{faq.answer}</p>
                        </div>
                        )}
                    </div>
                    );
                })}
                </div>
            </div>
            </div>
        </section>
        </main>
    </>
  );
}
