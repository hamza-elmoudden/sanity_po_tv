import {defineField, defineType} from 'sanity'

export const review = defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  fields: [
    defineField({
      name: 'fullname',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'country',
      title: 'Country',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'plan',
      title: 'Selected Plan',
      type: 'reference',
      to: [{type: 'plan'}],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stars',
      title: 'Stars',
      type: 'number',
      options: {list: [1, 2, 3, 4, 5], layout: 'radio', direction: 'horizontal'},
      validation: (Rule) => Rule.required().integer().min(1).max(5),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {fullname: 'fullname', country: 'country', stars: 'stars', plan: 'plan.title.en'},
    prepare: ({fullname, country, stars, plan}) => ({
      title: fullname,
      subtitle: [stars ? '★'.repeat(stars) : null, country, plan].filter(Boolean).join(' · '),
    }),
  },
})
