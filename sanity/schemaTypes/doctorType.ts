import {defineField, defineType} from 'sanity'

export const doctorType = defineType({
  name: 'doctor',
  title: 'Doctor',
  type: 'document',
  fields: [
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
      validation: (rule) => rule.required(),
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
      title: 'Degrees (e.g. BDS, FCPS)',
      type: 'string',
    }),
    defineField({
      name: 'pmdcNumber',
      title: 'PMDC registration number',
      type: 'string',
    }),
    defineField({
      name: 'experienceYears',
      title: 'Years of experience',
      type: 'number',
    }),
    defineField({
      name: 'specialities',
      title: 'Specialities',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'bio',
      title: 'About the doctor',
      type: 'array',
      of: [{type: 'block'}],
    }),
  ],
})