import {defineArrayMember, defineField, defineType} from 'sanity'

export const homepageType = defineType({
  name: 'homepage',
  title: 'Homepage Text',
  type: 'document',
  fields: [
    defineField({
      name: 'heroSubheading',
      title: 'Line under your name (top of the homepage)',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'trustItems',
      title: 'Short points under the top banner (3 to 4 work best)',
      type: 'array',
      of: [{type: 'string'}],
      validation: (rule) => rule.max(6),
    }),
    defineField({
      name: 'treatmentsIntro',
      title: 'Line under the "Treatments" heading',
      type: 'string',
      validation: (rule) => rule.max(120),
    }),
    defineField({
      name: 'steps',
      title: 'Your first visit: steps',
      type: 'array',
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'step',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'text',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        }),
      ],
    }),
    defineField({
      name: 'faqs',
      title: 'Common questions',
      type: 'array',
      validation: (rule) => rule.max(8),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'faq',
          fields: [
            defineField({
              name: 'question',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'answer',
              type: 'text',
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'question', subtitle: 'answer'}},
        }),
      ],
    }),
  ],
})