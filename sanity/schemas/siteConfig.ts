export default {
  name: 'siteConfig',
  title: 'Site configuration',
  type: 'document',
  fields: [
    { name: 'name', title: 'Site name', type: 'string' },
    { name: 'tagline', title: 'Tagline', type: 'string' },
    { name: 'subtitle', title: 'Subtitle', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    {
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string', title: 'Label' },
            { name: 'value', type: 'string', title: 'Value' },
          ],
          preview: {
            select: { title: 'label', subtitle: 'value' },
          },
        },
      ],
    },
  ],
};
