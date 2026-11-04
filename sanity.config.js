import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './src/sanity/schemas'
import { structure } from './src/sanity/structure'
import { CustomLogo, StudioIcon } from './src/sanity/components/CustomLogo'

const CAN_CREATE = new Set(['portfolio', 'testimonial', 'faq', 'clientLogo', 'legalPage'])

export default defineConfig({
  name: 'default',
  title: 'The Editly Foundry Co.',
  icon: StudioIcon,

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',

  basePath: '/admin',

  studio: {
    components: {
      logo: CustomLogo,
    },
  },

  plugins: [structureTool({ structure })],

  schema: {
    types: schemaTypes,
  },

  // Pages exist once each, so the "Create" button only offers the lists that can grow.
  document: {
    newDocumentOptions: (options) => options.filter((option) => CAN_CREATE.has(option.templateId)),
  },
})
