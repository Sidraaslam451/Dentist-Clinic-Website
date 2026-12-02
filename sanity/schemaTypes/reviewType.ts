import {defineField, defineType} from 'sanity'

export const reviewType = defineType({
  name: 'review',
  title: 'Patient review',
  type: 'document',
  fields: [
    defineField({
      name: 'patientName',
      title: 'Patient name (first name or initial only)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'text',
      title: 'Review text',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(400),
    }),
    defineField({
      name: 'treatment',
      title: 'Treatment (optional)',
      type: 'string',
    }),
    defineField({
      name: 'consent',
      title: 'Patient gave written permission to show this review',
      type: 'boolean',
      description:
        'Likhi hui ijazat ke baghair review website par nahi aaye ga',
      initialValue: false,
    }),
    defineField({
      name: 'featured',
      title: 'Show on homepage',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})