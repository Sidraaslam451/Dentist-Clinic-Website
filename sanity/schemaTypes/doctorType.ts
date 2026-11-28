import {defineField, defineType} from 'sanity'

export const doctorType = defineType({
  name: 'doctor',
  title: 'Doctor',
  type: 'document',
  fields: [
    defineField({
      name: 'isMain',
      title: 'This is the website owner',
      type: 'boolean',
      description: 'Sirf Dr. Bilal Siddiqui ke liye tick karein, baaqi sab ke liye nahi',
      initialValue: false,
    }),
    defineField({
      name: 'name',
      title: 'Full name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL (slug)',
      type: 'slug',
      options: {source: 'name'},
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
    }),
    defineField({
      name: 'degrees',
      title: 'Degrees (e.g. BDS, RDS)',
      type: 'string',
    }),
    defineField({
      name: 'pmdcNumber',
      title: 'PMDC registration number',
      type: 'string',
    }),
    defineField({
      name: 'experienceNote',
      title: 'Experience line',
      type: 'string',
      description: 'Example: 1 year of clinical practice',
    }),
    defineField({
      name: 'bio',
      title: 'About the doctor',
      type: 'array',
      of: [{type: 'block'}],
    }),
  ],
})