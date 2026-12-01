import { defineField, defineType } from "sanity";

/**
 * One entry in the category list. A document rather than a hardcoded dropdown
 * so the list can be added to and pruned in the Studio without a code change.
 * Sanity refuses to delete one that a project still points at, which keeps a
 * project from ending up with a category that no longer exists.
 */
export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Shown on the project page and as a filter on All Work.",
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      name: "titleAsc",
      title: "Name, A–Z",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title" },
  },
});
