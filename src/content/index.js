import { aboutDefaults } from "./about";
import { blogDefaults } from "./blog";
import { bookCallDefaults } from "./bookCall";
import { brandAssetsDefaults } from "./brandAssetsPage";
import { calculatorDefaults } from "./calculator";
import { careerDefaults } from "./career";
import { caseStudiesDefaults } from "./caseStudiesPage";
import { compareDefaults } from "./compare";
import { contactDefaults } from "./contact";
import { toSchema } from "./engine";
import { homeDefaults, homeSections } from "./home";
import { pricesDefaults, pricesSections } from "./prices";
import { pricingPageDefaults } from "./pricingPage";
import { servicePages } from "./services";
import { servicesHubDefaults } from "./servicesHub";
import { siteDefaults, siteSections } from "./site";
import { workDefaults } from "./work";
import { workflowDefaults } from "./workflow";

const SEO_LABELS = {
  seo: "Google & link preview",
  "seo.title": "Title in Google (under 60 characters)",
  "seo.description": "Description in Google (under 155 characters)",
};

const page = (title, defaults, sections = {}) => ({ title, defaults, sections: { ...SEO_LABELS, ...sections } });
const WHERE = { eyebrow: "Small label above the heading" };

// Every Admin document, in one list. The type name is also the document's id.
export const contentDocs = {
  siteContent: page("Logo, menu & footer", siteDefaults, siteSections),
  pricesContent: page("Prices", pricesDefaults, pricesSections),
  pageHome: page("Home", homeDefaults, homeSections),
  pageServices: page("All services", servicesHubDefaults),
  ...Object.fromEntries(Object.values(servicePages).map((service) => [service.type, page(service.label, service.defaults, {
    video: "Intro video section (shows when a video link is added)",
    work: "Selected work (your videos come from Work videos)",
    "work.samples": "Sample cards, shown only until this service has real videos",
    guide: "Longer explanation",
  })])),
  pageWork: page("Work", workDefaults),
  pagePricing: page("Pricing page", pricingPageDefaults, { servicePages: "Price section on service pages" }),
  pageCalculator: page("Calculator", calculatorDefaults, { services: "Services and wording (prices come from the Prices document)" }),
  pageWorkflow: page("Workflow", workflowDefaults, { keys: "Big words behind the five keys", steps: "The five steps (keys and list)", video: "Explainer video (shows when a video link is added)" }),
  pageAbout: page("About", aboutDefaults),
  pageContact: page("Contact", contactDefaults, { "hero.studioLine": "Line under the text: where the studio is", "direct.whatsappText": "WhatsApp link text (the number itself is in Site settings, and is never shown)" }),
  pageBookCall: page("Book a call", bookCallDefaults),
  pageCareer: page("Careers", careerDefaults),
  pageCompare: page("Agency vs freelancer", compareDefaults),
  pageCaseStudies: page("Case studies", caseStudiesDefaults, { studies: "Case studies. Add one to create a new page.", "studies.address": "Page address (lowercase words joined by hyphens)" }),
  pageBlog: page("Blog", blogDefaults, { posts: "Articles. Add one to create a new page.", "posts.address": "Page address (lowercase words joined by hyphens)" }),
  pageBrandAssets: page("Brand assets", brandAssetsDefaults),
};

export const contentSchemas = Object.entries(contentDocs).map(([type, doc]) => toSchema(type, doc.title, doc.defaults, { ...WHERE, ...doc.sections }));
