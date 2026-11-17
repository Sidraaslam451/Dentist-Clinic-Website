import {defineField, defineType} from 'sanity'

export const reviewType = defineType({
  name: 'review',
  title: 'Patient review',
  type: 'document',
  fields: [
    defineField({
      name: 'patientName',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'text',
      title: 'Review text',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'rating',
      type: 'number',
      validation: (rule) => rule.min(1).max(5),
    }),
    defineField({name: 'treatment', title: 'Treatment (optional)', type: 'string'}),
    defineField({name: 'featured', title: 'Show on homepage', type: 'boolean', initialValue: false}),
  ],
})