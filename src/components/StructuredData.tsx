export function StructuredData() {
  const hospitalSchema = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "Hospital"],
    name: "Thulasi Theertham Ayurveda Hospital & Yoga Center",
    alternateName: "Thulasitheertham Ayurveda",
    description:
      "Authentic Kerala Ayurveda hospital and yoga center in Pandalam offering Panchakarma therapy, Shirodhara, neuromuscular therapy, prenatal and postnatal care, diabetes reverse program, varicose vein treatment, yoga and meditation.",
    url: "https://thulasitheerthamayurveda.com",
    logo: "https://thulasitheerthamayurveda.com/images/uploads/logo/ttlogo.png",
    image: "https://thulasitheerthamayurveda.com/images/uploads/about/banner.jpg",
    telephone: ["+91-9400905525", "+91-8330013225"],
    email: "info@thulasitheerthamayurveda.com",
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    medicalSpecialty: [
      "Ayurvedic",
      "Panchakarma",
      "PhysicalTherapy",
      "Yoga",
      "Naturopathic",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pandalam",
      addressRegion: "Kerala",
      postalCode: "689501",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 9.2642,
      longitude: 76.6816,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "17:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "09:30",
        closes: "13:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: "Dr. P. N. Jayasingh",
      jobTitle: "Chief Physician",
    },
    employee: [
      {
        "@type": "Person",
        name: "Dr. P. N. Jayasingh",
        jobTitle: "Chief Physician & Founder",
        worksFor: { "@type": "MedicalClinic", name: "Thulasi Theertham Ayurveda Hospital" },
      },
      {
        "@type": "Person",
        name: "Dr. P. S. Venugopal",
        jobTitle: "Senior Consultant, Panchakarma",
      },
      {
        "@type": "Person",
        name: "Dr. Soumya R. Rajan",
        jobTitle: "Consultant, Internal Medicine",
      },
      {
        "@type": "Person",
        name: "Dr. Veena Venugopal S.",
        jobTitle: "Consultant, Garbhini & Stri Roga",
      },
    ],
    areaServed: ["Pandalam", "Pathanamthitta", "Central Travancore", "Kerala", "India"],
    knowsAbout: [
      "Panchakarma Therapy",
      "Shirodhara",
      "Neuromuscular Therapy",
      "Garbhini Paricharya",
      "Prasava Raksha",
      "Diabetes Reverse Program",
      "Varicose Vein Treatment",
      "Yoga and Meditation",
      "Ayurvedic Diet and Lifestyle",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Ayurvedic Treatments",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Panchakarma Therapy" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Shirodhara" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Neuromuscular Therapy" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Garbhini Paricharya & Prasava Raksha" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Diabetes Reverse Program" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Varicose Vein Treatment" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Yoga & Meditation" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Diet & Lifestyle Counselling" } },
      ],
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://thulasitheerthamayurveda.com/" },
      { "@type": "ListItem", position: 2, name: "About", item: "https://thulasitheerthamayurveda.com/#about" },
      { "@type": "ListItem", position: 3, name: "Treatments", item: "https://thulasitheerthamayurveda.com/#treatments" },
      { "@type": "ListItem", position: 4, name: "Doctors", item: "https://thulasitheerthamayurveda.com/#doctors" },
      { "@type": "ListItem", position: 5, name: "Contact", item: "https://thulasitheerthamayurveda.com/#contact" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where is Thulasi Theertham Ayurveda Hospital located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Thulasi Theertham Ayurveda Hospital & Yoga Center is located in Pandalam, Kerala 689501, in the educational and cultural capital of Central Travancore.",
        },
      },
      {
        "@type": "Question",
        name: "What are the working hours at Thulasi Theertham?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our OPD is open Monday to Saturday from 9:30 AM to 5:30 PM and on Sunday from 9:30 AM to 1:00 PM. For emergencies, please call +91 8330013225.",
        },
      },
      {
        "@type": "Question",
        name: "What treatments does Thulasi Theertham offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We offer Treatments We Provide, Panchakarma Therapy, Other Traditional Treatments including Shirodhara, Yoga and Meditation, Diet and Lifestyle Counselling, Neuromuscular Therapy, Garbhini Paricharya and Prasava Raksha, Diabetes Reverse Program and Varicose Vein Treatment.",
        },
      },
      {
        "@type": "Question",
        name: "Who are the doctors at Thulasi Theertham?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our team includes Dr. P. N. Jayasingh (Chief Physician & Founder), Dr. P. S. Venugopal (Senior Consultant, Panchakarma), Dr. Soumya R. Rajan (Consultant, Internal Medicine) and Dr. Veena Venugopal S. (Consultant, Garbhini and Stri Roga).",
        },
      },
      {
        "@type": "Question",
        name: "How do I book an appointment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can book an appointment by calling +91 94009 05525 or +91 83 300 13 225, by writing to info@thulasitheerthamayurveda.com, or by using the appointment form on our website.",
        },
      },
      {
        "@type": "Question",
        name: "Which Ayurvedic medicines are used at the hospital?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We have a dealership with Vaidyaratnam Ashtavaidyan Thaikkattu Mooss (Vaidyaratnam Oushadhasala Pvt. Limited) and provide the best quality classical and patent Ayurvedic medicines.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
