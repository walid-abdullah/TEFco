import { BellIcon } from '@sanity/icons/Bell'
import { CogIcon } from '@sanity/icons/Cog'
import { DocumentIcon } from '@sanity/icons/Document'
import { DocumentsIcon } from '@sanity/icons/Documents'
import { HomeIcon } from '@sanity/icons/Home'
import { ImagesIcon } from '@sanity/icons/Images'
import { StarIcon } from '@sanity/icons/Star'
import { TagIcon } from '@sanity/icons/Tag'
import { servicePages } from '../content/services'

const list = (S, title, schemaType, icon) =>
  S.listItem().title(title).icon(icon).schemaType(schemaType).child(S.documentTypeList(schemaType).title(title))

const single = (S, title, schemaType, icon = DocumentIcon) =>
  S.listItem().title(title).icon(icon).id(schemaType).child(S.document().schemaType(schemaType).documentId(schemaType).title(title))

// The menu follows the website: shared parts, then each page in menu order, then lists of things.
export const structure = (S) =>
  S.list()
    .title('Editly Foundry')
    .items([
      single(S, 'Logo, menu & footer', 'siteContent', CogIcon),
      single(S, 'Prices', 'pricesContent', TagIcon),
      S.divider(),
      S.listItem().title('Pages').icon(DocumentsIcon).child(
        S.list().title('Pages').items([
          single(S, 'Home', 'pageHome', HomeIcon),
          single(S, 'Founder video (on Home and About)', 'homepage', ImagesIcon),
          single(S, 'Work', 'pageWork'),
          S.divider(),
          single(S, 'All services', 'pageServices'),
          ...Object.values(servicePages).map((service) => single(S, `Service: ${service.label}`, service.type)),
          S.divider(),
          single(S, 'Workflow', 'pageWorkflow'),
          single(S, 'Pricing page', 'pagePricing'),
          single(S, 'Calculator', 'pageCalculator'),
          single(S, 'About', 'pageAbout'),
          single(S, 'Contact', 'pageContact'),
          single(S, 'Book a call', 'pageBookCall'),
          single(S, 'Careers', 'pageCareer'),
          single(S, 'Agency vs freelancer', 'pageCompare'),
          single(S, 'Brand assets', 'pageBrandAssets'),
        ])
      ),
      single(S, 'Blog', 'pageBlog', DocumentIcon),
      single(S, 'Case studies', 'pageCaseStudies', StarIcon),
      S.divider(),
      list(S, 'Work videos', 'portfolio', ImagesIcon),
      list(S, 'Client reviews', 'testimonial', StarIcon),
      list(S, 'FAQ (on Home)', 'faq', DocumentIcon),
      list(S, 'Client logos', 'clientLogo', ImagesIcon),
      S.divider(),
      single(S, 'Top banner', 'promoBanner', BellIcon),
      list(S, 'Legal pages', 'legalPage', DocumentsIcon),
    ])
