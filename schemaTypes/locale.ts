import { defineType, defineField } from 'sanity'

// Supported languages — add more here if needed.
// Each language targets one country: `id` is the field name stored in Sanity (and the
// URL prefix on the site), `hreflang` is the language-COUNTRY tag sent to search engines.
// Keep in sync with LOCALES / LOCALE_COUNTRY in the front-end's lib/i18n.ts.
export const SUPPORTED_LANGUAGES = [
  { id: 'en', title: 'English (United Kingdom)', country: 'GB', hreflang: 'en-GB', isDefault: true },
  { id: 'pl', title: 'Polish (Poland)', country: 'PL', hreflang: 'pl-PL' },
  { id: 'tr', title: 'Turkish (Turkey)', country: 'TR', hreflang: 'tr-TR' },
  { id: 'de', title: 'German (Germany)', country: 'DE', hreflang: 'de-DE' },
]

/**
 * localeString — single-line translated text
 * Usage:  type: 'localeString'
 */
export const localeString = defineType({
  name: 'localeString',
  title: 'Localized String',
  type: 'object',
  // Show the flag of the default language as the preview icon
  fieldsets: [
    { name: 'translations', title: 'Translations', options: { collapsible: true } },
  ],
  fields: SUPPORTED_LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'string',
      fieldset: lang.isDefault ? undefined : 'translations',
      validation: lang.isDefault ? (R) => R.required() : undefined,
    })
  ),
})

/**
 * localeText — multi-line translated text (textarea)
 * Usage:  type: 'localeText'
 */
export const localeText = defineType({
  name: 'localeText',
  title: 'Localized Text',
  type: 'object',
  fieldsets: [
    { name: 'translations', title: 'Translations', options: { collapsible: true } },
  ],
  fields: SUPPORTED_LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'text',
      fieldset: lang.isDefault ? undefined : 'translations',
      validation: lang.isDefault ? (R) => R.required() : undefined,
    })
  ),
})

/**
 * localeTags — translated list of tags (e.g. SEO keywords)
 * Usage:  type: 'localeTags'
 */
export const localeTags = defineType({
  name: 'localeTags',
  title: 'Localized Tags',
  type: 'object',
  fieldsets: [
    { name: 'translations', title: 'Translations', options: { collapsible: true } },
  ],
  fields: SUPPORTED_LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      fieldset: lang.isDefault ? undefined : 'translations',
    })
  ),
})

/**
 * localeSlug — one slug per language, each generated from the matching
 * language of the document's `title` (a localeString).
 * Usage:  type: 'localeSlug'
 */
export const localeSlug = defineType({
  name: 'localeSlug',
  title: 'Localized Slug',
  type: 'object',
  fieldsets: [
    { name: 'translations', title: 'Translations', options: { collapsible: true } },
  ],
  fields: SUPPORTED_LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'slug',
      options: { source: `title.${lang.id}`, maxLength: 96 },
      fieldset: lang.isDefault ? undefined : 'translations',
      validation: lang.isDefault ? (R) => R.required() : undefined,
    })
  ),
})

/**
 * Max-length validator for localeString / localeText fields.
 * `.max()` doesn't work on object types, so check each language value instead.
 * Usage:  validation: (R) => R.custom(maxLocaleLength(60))
 */
export const maxLocaleLength =
  (max: number) =>
  (value?: Record<string, unknown>): true | string => {
    if (!value) return true
    for (const lang of SUPPORTED_LANGUAGES) {
      const text = value[lang.id]
      if (typeof text === 'string' && text.length > max) {
        return `${lang.title} must be at most ${max} characters (currently ${text.length})`
      }
    }
    return true
  }
