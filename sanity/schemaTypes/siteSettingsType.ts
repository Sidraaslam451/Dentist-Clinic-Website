import {defineField, defineType} from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Clinic Settings',
  type: 'document',
  fields: [
    defineField({name: 'clinicName', title: 'Clinic name', type: 'string'}),
    defineField({name: 'phone', title: 'Phone number', type: 'string'}),
    defineField({name: 'whatsapp', title: 'WhatsApp number', type: 'string'}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'address', title: 'Address', type: 'text', rows: 3}),
    defineField({name: 'mapLink', title: 'Google Maps link', type: 'url'}),
    defineField({name: 'timings', title: 'Timings', type: 'text', rows: 4}),
    defineField({name: 'logo', title: 'Logo', type: 'image'}),
    defineField({name: 'facebook', title: 'Facebook link', type: 'url'}),
    defineField({name: 'instagram', title: 'Instagram link', type: 'url'}),
  ],
})