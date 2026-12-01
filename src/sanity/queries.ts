import { defineQuery } from "next-sanity";

const IMAGE = `{
  ...,
  asset->{ _id, url, metadata { lqip, dimensions } }
}`;

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0]{
    name, role, location, email, phone, bio, aboutBody, capabilities,
    heroLead, heroTrail,
    socials[]{ label, href },
    heroImage ${IMAGE},
    portrait ${IMAGE}
  }
`);

/** The Portfolio page is nothing but this list, in this order. */
export const PORTFOLIO_IMAGES_QUERY = defineQuery(`
  *[_type == "siteSettings"][0].portfolioImages[] ${IMAGE}
`);

const PROJECT_CARD = `{
  "slug": slug.current,
  title, subtitle, year, featured, tone,
  "categories": categories[]->title,
  coverImage ${IMAGE}
}`;

export const ALL_PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]
    | order(order asc, year desc) ${PROJECT_CARD}
`);

export const FEATURED_PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && featured == true && defined(slug.current)]
    | order(order asc, year desc) ${PROJECT_CARD}
`);

export const PROJECT_SLUGS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]{ "slug": slug.current }
`);

export const PROJECT_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    "slug": slug.current,
    title, subtitle, year, client, role, tone,
    "categories": categories[]->title,
    summary, challenge, approach, outcome,
    coverImage ${IMAGE},
    sections[]{ heading, body, tone, image ${IMAGE} }
  }
`);

/** The About page's Publications section, in the order set in the Studio. */
export const PUBLICATIONS_QUERY = defineQuery(`
  *[_type == "publications"][0].items[]{
    title, publisher, month, year, type, doi, readMoreUrl
  }
`);

/** Ordered list used by both timelines on the About page. */
export const ENTRIES_QUERY = defineQuery(`
  *[_type == "entry"] | order(order asc){
    kind, title, company, place, from, to
  }
`);
