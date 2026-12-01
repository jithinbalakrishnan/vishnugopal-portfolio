import { defineArrayMember, defineField, defineType } from "sanity";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * A single document holding the whole list, so the rows can be dragged into
 * order in the Studio — separate documents would have to be ordered by typing
 * numbers, the way the timeline entries are.
 */
export const publications = defineType({
  name: "publications",
  title: "Publications",
  type: "document",
  fields: [
    defineField({
      name: "items",
      title: "Publications",
      type: "array",
      description:
        "Shown on the About page, below Education, in this order. Drag a row by its handle to move it.",
      of: [
        defineArrayMember({
          type: "object",
          name: "publication",
          fields: [
            defineField({
              name: "title",
              title: "Title of the journal",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "publisher", title: "Publisher name", type: "string" }),
            defineField({
              name: "month",
              type: "string",
              options: {
                list: MONTHS.map((m) => ({ title: m, value: m })),
              },
            }),
            defineField({
              name: "year",
              type: "number",
              validation: (rule) => rule.integer().min(1900).max(2200),
            }),
            defineField({
              name: "type",
              title: "Type of journal",
              type: "string",
              description: "e.g. Research paper, Review article, Conference paper.",
            }),
            defineField({
              name: "doi",
              title: "DOI",
              type: "string",
              description:
                "The identifier on its own, e.g. 10.1109/ACCESS.2024.123456 — the link to doi.org is built for you.",
            }),
            defineField({
              name: "readMoreUrl",
              title: "Read more link",
              type: "url",
            }),
          ],
          preview: {
            select: {
              title: "title",
              publisher: "publisher",
              month: "month",
              year: "year",
            },
            prepare: ({ title, publisher, month, year }) => ({
              title,
              subtitle: [[month, year].filter(Boolean).join(" "), publisher]
                .filter(Boolean)
                .join(" · "),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Publications" }),
  },
});
