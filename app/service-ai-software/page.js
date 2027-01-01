import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import ServicePage from '@/components/service-generic/ServicePage';

export const metadata = {
  title: "AI Software Development in Pune",
  description: "Add AI to your website, app or business software, or build a new AI product. AI features from ₹24,999.",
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
  "accent": "#6a35e8",
  "accent2": "#c026d3",
  "heroMock": "askdata",
  "packages": "ai-software",
  "eyebrow": "AI SOFTWARE",
  "title": "Software That",
  "titleAccent": "Thinks With You",
  "sub": "We connect AI to the tools and data you already have, so your team finds answers and finishes routine work faster.",
  "tags": [
    "AI chat with your data",
    "Smart search",
    "Document reading",
    "Summaries",
    "Automation"
  ],
  "metrics": [
    {
      "n": "₹24,999",
      "l": "One AI feature from"
    },
    {
      "n": "₹59,999",
      "l": "Full AI app from"
    },
    {
      "n": "Web + Mobile",
      "l": "Works on both"
    },
    {
      "n": "Private",
      "l": "Keys stay on the server"
    }
  ],
  "marquee": [
    "Claude",
    "OpenAI",
    "Gemini",
    "Next.js",
    "Flutter",
    "Supabase",
    "Node.js",
    "Firebase"
  ],
  "reasons": [
    {
      "heading": "AI connected to your own system",
      "body": "Your website, sheets, documents or database become the source. The AI works with your information instead of guessing.",
      "mock": "aiflow"
    },
    {
      "heading": "Ask in plain words, get an answer",
      "body": "No filters, no long reports. Type a question and see the answer with the numbers behind it.",
      "mock": "askdata"
    }
  ],
  "process": [
    {
      "step": "01",
      "title": "Find the use",
      "desc": "We pick one task where AI saves real time."
    },
    {
      "step": "02",
      "title": "Try",
      "desc": "A small working version with your data."
    },
    {
      "step": "03",
      "title": "Build",
      "desc": "Login, security, limits and a clean screen."
    },
    {
      "step": "04",
      "title": "Launch",
      "desc": "We hand over, watch the results and improve."
    }
  ],
  "capabilities": [
    {
      "title": "AI in Your Software",
      "desc": "Add chat, search or summaries to what you use today.",
      "icon": "🔌"
    },
    {
      "title": "New AI Products",
      "desc": "Web and mobile apps built around AI.",
      "icon": "🚀"
    },
    {
      "title": "Document AI",
      "desc": "Read bills, forms and PDFs into clean data.",
      "icon": "📄"
    }
  ],
  "faqs": [
    {
      "q": "Can you add AI to my existing website or app?",
      "a": "Usually yes. We first check how it is built, then tell you what is possible and the price."
    },
    {
      "q": "Is my data safe?",
      "a": "API keys stay on the server and only the data needed for a task is sent to the AI provider. We agree on what can be shared before we start."
    },
    {
      "q": "Who pays for AI usage?",
      "a": "The AI provider bills usage at actual cost. We set limits so it stays under control."
    }
  ],
  "ctaHeading": "Have an idea for AI software?",
  "ctaSub": "Describe the work that takes too much time. We will tell you if AI can help."
};

export default function AiSoftwarePage() {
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
