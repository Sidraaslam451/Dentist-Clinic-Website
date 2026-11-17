import {defineField, defineType} from 'sanity'

export const galleryType = defineType({
  name: 'galleryItem',
  title: 'Before / After gallery',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Case title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'treatment',
      title: 'Treatment',
      type: 'reference',
      to: [{type: 'service'}],
    }),
    defineField({
      name: 'beforeImage',
      title: 'Before photo',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'afterImage',
      title: 'After photo',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'consent',
      title: 'Patient consent taken',
      type: 'boolean',
      description: 'Photo lagane se pehle patient ki ijazat zaroor lein',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
  ],
})