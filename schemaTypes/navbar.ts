import { defineType, defineField } from "sanity";

export const navBar = defineType({
  name: "navbar",
  title: "Nave Bar",
  type: "document",
  fields: [
    defineField({
      name: "names",
      title: "Names",
      type: "array",
      of: [
        {
          type: "localeString",
        },
      ],
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA Button Label",
      type: "localeString",
      description: "Navbar button text. Empty = the site's default (\"Subscribe now\").",
    }),
  ],
});
