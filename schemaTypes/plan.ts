import { defineType, defineField } from "sanity";

export const plan = defineType({
  name: "plan",
  title: "Plan",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "localeString",
      validation: (R) => R.required(),
    }),

    defineField({
      name: "Shortdescription",
      title: "Short Description",
      type: "localeText",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "localeText",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "price",
      title: "Price (PLN, zł)",
      type: "number",
      validation: (R) => R.required().positive(),
    }),
    defineField({
      name: "oldPrice",
      title: "Old Price (PLN, zł)",
      type: "number",
      validation: (R) => R.positive(),
    }),
    defineField({
      name: "priceEur",
      title: "Price (EUR, €)",
      type: "number",
      validation: (R) => R.required().positive(),
    }),
    defineField({
      name: "oldPriceEur",
      title: "Old Price (EUR, €)",
      type: "number",
      validation: (R) => R.positive(),
    }),
    // Replaced by the separate PLN and EUR prices. Only shown on plans still set to another
    // currency, because the website formats `price` with this value.
    defineField({
      name: "currency",
      title: "Currency (old setting)",
      type: "string",
      description: "Enter the złoty amounts in the PLN fields, then set this to PLN.",
      options: { list: ["PLN", "EUR", "USD", "GBP"], layout: "radio", direction: "horizontal" },
      hidden: ({ value }) => !value || value === "PLN",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "salesCount",
      title: "Number of Sales",
      type: "number",
      initialValue: 0,
      validation: (R) => R.min(0).integer(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "localeSlug",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    select: {
      title: "title.en",
      price: "price",
      priceEur: "priceEur",
      media: "image",
    },
    prepare({ title, price, priceEur, media }) {
      return { title, subtitle: `${price ?? "—"} zł / ${priceEur ?? "—"} €`, media };
    },
  },
});
