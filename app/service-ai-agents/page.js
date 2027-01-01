import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import ServicePage from '@/components/service-generic/ServicePage';

export const metadata = {
  title: "AI Agent and WhatsApp Chatbot Development in Pune",
  description: "AI agents that answer customers on WhatsApp and your website day and night. Setup ₹12,000 plus ₹2,000 a month.",
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/assets/css/redesign.css',
    ]),
  },
};

const config = {
  "accent": "#0b7d56",
  "accent2": "#0e9aa0",
  "heroMock": "chat",
  "packages": "ai-agents",
  "eyebrow": "AI AGENTS",
  "title": "Never Miss a",
  "titleAccent": "Customer Message",
  "sub": "A customer asks at 11 PM. Your AI agent answers, notes what they need and sends you the details.",
  "tags": [
    "WhatsApp",
    "Website chat",
    "Hindi and English",
    "Booking details",
    "Owner approval"
  ],
  "metrics": [
    {
      "n": "24×7",
      "l": "Replies"
    },
    {
      "n": "2",
      "l": "Languages to start"
    },
    {
      "n": "₹12,000",
      "l": "Setup from"
    },
    {
      "n": "₹2,000",
      "l": "Per month"
    }
  ],
  "marquee": [
    "Clinics",
    "Restaurants",
    "Banquets",
    "Jewellery",
    "Coaching",
    "Real Estate",
    "Shops",
    "Hotels"
  ],
  "reasons": [
    {
      "heading": "It answers the questions you get every day",
      "body": "Address, timing, price, availability and booking. The agent replies from the answers you give us, so it says what you would say.",
      "mock": "agentflow"
    },
    {
      "heading": "You get a ready enquiry, not just a chat",
      "body": "The agent asks for the name, the need and a good time, then passes it to you. Your team starts with the important part.",
      "mock": "handover"
    }
  ],
  "process": [
    {
      "step": "01",
      "title": "Share",
      "desc": "You give us your common questions and answers."
    },
    {
      "step": "02",
      "title": "Build",
      "desc": "We create the agent and connect your channel."
    },
    {
      "step": "03",
      "title": "Test",
      "desc": "You chat with it and tell us what to change."
    },
    {
      "step": "04",
      "title": "Go live",
      "desc": "It starts after your approval. We keep it updated."
    }
  ],
  "capabilities": [
    {
      "title": "WhatsApp Agent",
      "desc": "Replies to enquiries on your business number.",
      "icon": "💬"
    },
    {
      "title": "Website Agent",
      "desc": "Helps visitors choose and contact you.",
      "icon": "🌐"
    },
    {
      "title": "Office Agent",
      "desc": "Reminders, follow-ups and daily summaries.",
      "icon": "🗂️"
    }
  ],
  "faqs": [
    {
      "q": "Will it replace my staff?",
      "a": "No. It handles the repeated questions. Anything difficult or important goes to you or your team."
    },
    {
      "q": "Can it reply in Hindi?",
      "a": "Yes. It can reply in Hindi and English. Tell us if you need Marathi too."
    },
    {
      "q": "What does the monthly fee cover?",
      "a": "Running the agent, small answer changes and support. WhatsApp message charges are separate, at actual cost."
    }
  ],
  "ctaHeading": "Want to see it reply?",
  "ctaSub": "Tell us your business and we will show you a demo with your own questions."
};

export default function AiAgentsPage() {
  return (
    <div className="redesign">
      <CustomCursor />
      <Navbar />
      <main>
        <ServicePage config={config} />
      </main>
      <Footer />
    </div>
  );
}
