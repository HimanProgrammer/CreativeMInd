import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import ServicePage from '@/components/service-generic/ServicePage';

export const metadata = {
  title: "3D Modelling and 3D Printing Service in Pune",
  description: "3D models from your photo, sketch or size, and 3D printed parts, gifts and prototypes. Models from ₹1,499, printing from ₹15 per gram.",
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
  "accent": "#c2410c",
  "accent2": "#d97706",
  "heroMock": "printer",
  "packages": "3d",
  "eyebrow": "3D MODELS & 3D PRINTING",
  "title": "From Your Idea To",
  "titleAccent": "A Real Object",
  "sub": "Send a photo, a sketch or just the size. We make the 3D model, show you the preview and print it.",
  "tags": [
    "3D models",
    "Prototypes",
    "Gifts and trophies",
    "Logo signs",
    "Spare parts"
  ],
  "metrics": [
    {
      "n": "₹1,499",
      "l": "3D model from"
    },
    {
      "n": "₹15",
      "l": "Printing per gram from"
    },
    {
      "n": "1 piece",
      "l": "Minimum order"
    },
    {
      "n": "3 formats",
      "l": "STL, OBJ or GLB"
    }
  ],
  "marquee": [
    "Prototypes",
    "Name Plates",
    "Logo Signs",
    "Trophies",
    "Keychains",
    "Architecture Models",
    "Spare Parts",
    "Figurines"
  ],
  "reasons": [
    {
      "heading": "Watch your idea take shape, layer by layer",
      "body": "3D printing builds the object from the bottom up. It suits single pieces, samples and small batches, with no mould to pay for.",
      "mock": "ideaflow"
    },
    {
      "heading": "See the model before it is printed",
      "body": "You get preview images first. We change the shape or size, then print after you approve.",
      "mock": "model"
    }
  ],
  "process": [
    {
      "step": "01",
      "title": "Send",
      "desc": "A photo, sketch, size or ready 3D file."
    },
    {
      "step": "02",
      "title": "Quote",
      "desc": "We confirm the price, material and time."
    },
    {
      "step": "03",
      "title": "Model",
      "desc": "You check the preview and ask for changes."
    },
    {
      "step": "04",
      "title": "Print",
      "desc": "We print, clean and hand over your piece."
    }
  ],
  "capabilities": [
    {
      "title": "3D Modelling",
      "desc": "Products, logos, characters and parts.",
      "icon": "🧊"
    },
    {
      "title": "3D Printing",
      "desc": "One piece or a small batch.",
      "icon": "🖨️"
    },
    {
      "title": "3D for Marketing",
      "desc": "Product images and videos from your model.",
      "icon": "🎬"
    }
  ],
  "faqs": [
    {
      "q": "I do not have a 3D file. Can you still print it?",
      "a": "Yes. Choose Model + Print. We make the 3D model from your photo, sketch or measurements first."
    },
    {
      "q": "How is the price decided?",
      "a": "By size, weight, detail and material. We confirm the exact price before starting."
    },
    {
      "q": "Can I order only one piece?",
      "a": "Yes. There is no minimum quantity."
    }
  ],
  "ctaHeading": "What would you like to make?",
  "ctaSub": "Send us a photo or sketch on WhatsApp and we will tell you the price."
};

export default function ThreeDPage() {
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
