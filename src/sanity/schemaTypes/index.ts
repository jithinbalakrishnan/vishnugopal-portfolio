import type { SchemaTypeDefinition } from "sanity";
import { category } from "./category";
import { entry } from "./entry";
import { project } from "./project";
import { publications } from "./publications";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  project,
  category,
  entry,
  publications,
  siteSettings,
];
