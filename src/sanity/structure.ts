import type { StructureResolver } from "sanity/structure";

/** Pins Site settings as a single editable document rather than a list. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings"),
        ),
      S.listItem()
        .title("Publications")
        .id("publications")
        .child(
          S.document().schemaType("publications").documentId("publications"),
        ),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("category").title("Categories"),
      S.documentTypeListItem("entry").title("Timeline"),
    ]);
