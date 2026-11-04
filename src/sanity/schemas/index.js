import homepage from './homepage'
import portfolio from './portfolio'
import testimonial from './testimonial'
import faq from './faq'
import clientLogo from './clientLogo'
import promoBanner from './promoBanner'
import legalPage from './legalPage'

import { contentSchemas } from '../../content'

export const schemaTypes = [
  ...contentSchemas,
  homepage,
  portfolio,
  testimonial,
  faq,
  clientLogo,
  promoBanner,
  legalPage,
]
