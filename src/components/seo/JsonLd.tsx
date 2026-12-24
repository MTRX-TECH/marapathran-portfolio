import { FAQ_ITEMS, SITE_URL } from "@/lib/seo";
import { projects } from "@/data/projects";

export default function JsonLd() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#marapathran`,
    name: "Marapathran",
    givenName: "Marapathran",
    additionalName: "V",
    alternateName: ["Marapathran V", "Marathran", "marapathran_v"],
    url: SITE_URL,
    image: `${SITE_URL}/images/founder.png`,
    email: "mailto:marapathranv@gmail.com",
    jobTitle: "Founder, CEO & Owner of MTRX TECH",
    description:
      "Marapathran (Marapathran V) is a systems architect, software engineer, and the Founder, CEO, and owner of MTRX TECH.",
    worksFor: {
      "@id": `${SITE_URL}/#mtrx-tech`,
    },
    owns: {
      "@id": `${SITE_URL}/#mtrx-tech`,
    },
    sameAs: [
      "https://linkedin.com/in/marapathranv",
      "https://github.com/MTRX-TECH",
      "https://instagram.com/marapathran_v",
    ],
    knowsAbout: [
      "Systems Architecture",
      "Full-Stack Software Engineering",
      "SaaS Multi-Tenancy",
      "Real-Time GPS Telemetry",
      "IoT & Edge Computing",
      "AI-Powered Platforms",
      "Next.js",
      "TypeScript",
      "Node.js",
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#mtrx-tech`,
    name: "MTRX TECH",
    alternateName: ["MTRX", "MTRX TECH Ecosystem"],
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    slogan: "Born to Make Impact",
    email: "mailto:marapathranv@gmail.com",
    brand: {
      "@type": "Brand",
      name: "MTRX TECH",
    },
    founder: {
      "@id": `${SITE_URL}/#marapathran`,
    },
    sameAs: [
      "https://github.com/MTRX-TECH",
      "https://instagram.com/MTRX_TECH",
    ],
    description:
      "MTRX TECH is an independent technology venture founded and owned by Marapathran (Marapathran V), building CampusOS, MTRX FLOW, MTRX Bus Tracker, TalentTrack, CanteenPay, and connected industry software platforms.",
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: "Marapathran (Marapathran V) — Founder & Owner of MTRX TECH",
    mainEntity: {
      "@id": `${SITE_URL}/#marapathran`,
    },
    about: {
      "@id": `${SITE_URL}/#marapathran`,
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Marapathran — Official Portfolio | Founder & Owner of MTRX TECH",
    alternateName: [
      "Marapathran Portfolio",
      "Marathran Portfolio",
      "MTRX TECH Portfolio",
    ],
    url: SITE_URL,
    author: {
      "@id": `${SITE_URL}/#marapathran`,
    },
    publisher: {
      "@id": `${SITE_URL}/#mtrx-tech`,
    },
    about: {
      "@id": `${SITE_URL}/#marapathran`,
    },
  };

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "MTRX TECH Portfolio by Marapathran",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        url: `${SITE_URL}/projects/${project.id}`,
        image: `${SITE_URL}${project.image}`,
        author: {
          "@id": `${SITE_URL}/#marapathran`,
        },
        publisher: {
          "@id": `${SITE_URL}/#mtrx-tech`,
        },
        applicationCategory: "BusinessApplication",
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
