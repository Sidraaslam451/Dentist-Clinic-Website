import {type SchemaTypeDefinition} from 'sanity'
import {serviceType} from './serviceType'
import {doctorType} from './doctorType'
import {siteSettingsType} from './siteSettingsType'
import {postType} from './postType'
import {reviewType} from './reviewType'
import {galleryType} from './galleryType'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [
    serviceType,
    doctorType,
    siteSettingsType,
    postType,
    reviewType,
    galleryType,
  ],
}