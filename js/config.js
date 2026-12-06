/**
 * APPNEXA — central site configuration
 *
 * This is a static HTML/CSS/JS site (no bundler). Browser JavaScript cannot
 * read .env files. Put public EmailJS values here, or copy
 * js/emailjs.local.example.js → js/emailjs.local.js (gitignored) and uncomment
 * the local script tag in index.html.
 *
 * Never put an EmailJS private / secret key in this file.
 */
window.APPNEXA_CONFIG = {
  brandName: 'APPNEXA',
  tagline: 'Turning Ideas Into Digital Experiences.',
  siteUrl: 'https://appnexa-website.web.app',

  // Displayed on the site. Recipient inbox is also set in the EmailJS template.
  email: 'appnexa.digital@gmail.com',
  phoneDisplay: '0310-0012746',

  // WhatsApp — change the number in ONE place
  whatsappNumber: '923100012746',
  whatsapp: 'https://wa.me/923100012746',
  whatsappMessage:
    'Hi APPNEXA! I visited your website and would like to discuss a mobile app development project.',

  /**
   * EmailJS (browser public identifiers only)
   * Fill these from https://dashboard.emailjs.com after you create a service + template.
   */
  emailjs: {
    publicKey: '',
    serviceId: 'service_42cxcsd',
    templateId: '',
  },

  packages: {
    basic: {
      name: 'Basic',
      price: 'Rs. 15,000',
      message: 'Hi APPNEXA! I am interested in your Basic Mobile App Development Package for Rs. 15,000.',
    },
    business: {
      name: 'Business',
      price: 'Rs. 40,000',
      message: 'Hi APPNEXA! I am interested in your Business Mobile App Development Package for Rs. 40,000.',
    },
    professional: {
      name: 'Professional',
      price: 'Rs. 75,000',
      message: 'Hi APPNEXA! I am interested in your Professional Mobile App Development Package for Rs. 75,000.',
    },
  },

  social: {
    linkedin: '',
    facebook: '',
    twitter: '',
    instagram: '',
    github: '',
  },

  projectTypes: [
    'Android Application',
    'iOS Application',
    'React Native / Cross-Platform',
    'Custom Mobile Application',
    'App Maintenance & Support',
    'Other',
  ],

  budgetRanges: [
    'Not sure yet',
    'Basic package (Rs. 15,000)',
    'Business package (Rs. 40,000)',
    'Professional package (Rs. 75,000)',
    'Custom / above Rs. 75,000',
  ],
};
