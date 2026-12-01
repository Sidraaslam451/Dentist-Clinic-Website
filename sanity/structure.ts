import type {StructureResolver} from 'sanity/structure'

const singletonTypes = ['siteSettings', 'homepage']
const hiddenTypes = ['post', 'review']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Clinic Settings')
        .id('siteSettings')
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings')
        ),
      S.listItem()
        .title('Homepage Text')
        .id('homepage')
        .child(S.document().schemaType('homepage').documentId('homepage')),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => {
        const id = item.getId() as string
        return !singletonTypes.includes(id) && !hiddenTypes.includes(id)
      }),
    ])