import {defineField, defineType} from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Contact and Practice',
  type: 'document',
  fields: [
    defineField({
      name: 'practiceName',
      title: 'Clinic where you practise',
      type: 'string',
      description: 'Example: The Room Dental Clinic and Implant Centre',
    }),
    defineField({name: 'address', title: 'Address', type: 'text', rows: 3}),
    defineField({name: 'mapLink', title: 'Google Maps link', type: 'url'}),
    defineField({
      name: 'mapEmbedUrl',
      title: 'Google Maps embed URL (optional)',
      type: 'url',
      description:
        'Google Maps > Share > Embed a map > copy only the link inside src="..."',
    }),
    defineField({name: 'timings', title: 'Timings', type: 'text', rows: 3}),
    defineField({name: 'phone', title: 'Phone number', type: 'string'}),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp number',
      type: 'string',
      description: 'International format, example: 923102603798',
    }),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'instagram', title: 'Instagram link', type: 'url'}),
    defineField({
      name: 'showTeam',
      title: 'Show clinic team on the website',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})