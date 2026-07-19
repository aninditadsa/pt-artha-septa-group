import { type SchemaTypeDefinition } from 'sanity'
import siteConfig from '../schemas/siteConfig'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [siteConfig],
}
