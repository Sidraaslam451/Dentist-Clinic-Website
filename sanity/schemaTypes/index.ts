import {type SchemaTypeDefinition} from 'sanity'
import {serviceType} from './serviceType'
import {doctorType} from './doctorType'
import {siteSettingsType} from './siteSettingsType'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [serviceType, doctorType, siteSettingsType],
}