import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import ServicePage from '@/components/service-generic/ServicePage';

export const metadata = {
  title: "Office Management System Software in Pune",
  description: "Attendance, leave, tasks, salary, clients and invoices in one office management system. One-time price from ₹29,999.",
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
  "accent": "#1a56c4",
  "accent2": "#0b86c9",
  "heroMock": "office",
  "packages": "office",
  "eyebrow": "OFFICE MANAGEMENT SYSTEM",
  "title": "Your Whole Office",
  "titleAccent": "In One Place",
  "sub": "Stop searching registers, Excel files and WhatsApp groups. See who is in, what is pending and what is due on one screen.",
  "tags": [
    "Attendance",
    "Leave",
    "Tasks",
    "Salary",
    "Clients",
    "Invoices"
  ],
  "metrics": [
    {
      "n": "₹29,999",
      "l": "One-time price from"
    },
    {
      "n": "10 to 50",
      "l": "People in standard packages"
    },
    {
      "n": "Any device",
      "l": "Phone and computer"
    },
    {
      "n": "Your brand",
      "l": "Logo and colours"
    }
  ],
  "marquee": [
    "Offices",
    "Clinics",
    "Coaching",
    "Agencies",
    "CA Firms",
    "Real Estate",
    "Showrooms",
    "Workshops"
  ],
  "reasons": [
    {
      "heading": "Know who is in today",
      "body": "Attendance and leave in one view. No register and no calls to check.",
      "mock": "officeflow"
    },
    {
      "heading": "Every task has an owner and a date",
      "body": "Give work, see what is finished and follow up on what is late, from your phone.",
      "mock": "tasks"
    }
  ],
  "process": [
    {
      "step": "01",
      "title": "Understand",
      "desc": "We see how your office works today."
    },
    {
      "step": "02",
      "title": "Plan",
      "desc": "You choose the modules you really need."
    },
    {
      "step": "03",
      "title": "Build",
      "desc": "We set it up with your staff, logo and data."
    },
    {
      "step": "04",
      "title": "Train",
      "desc": "We show your team how to use it."
    }
  ],
  "capabilities": [
    {
      "title": "People",
      "desc": "Attendance, leave, salary and documents.",
      "icon": "👥"
    },
    {
      "title": "Work",
      "desc": "Tasks, deadlines, notices and reminders.",
      "icon": "✅"
    },
    {
      "title": "Money",
      "desc": "Quotations, invoices, expenses and reports.",
      "icon": "🧾"
    }
  ],
  "faqs": [
    {
      "q": "Is it a monthly subscription?",
      "a": "No. The packages are a one-time price. Hosting after the first year and new features are extra."
    },
    {
      "q": "Can you move my Excel data?",
      "a": "Yes. Send us a sample sheet and we will include it in the quote."
    },
    {
      "q": "Can it be changed for my office?",
      "a": "Yes. We start with the modules you need and add your own steps, forms and reports."
    }
  ],
  "ctaHeading": "Ready to put your office in order?",
  "ctaSub": "Tell us your team size and what takes the most time."
};

export default function OfficeManagementPage() {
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
