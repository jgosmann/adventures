import rss from "@astrojs/rss"
import { getCollection } from "astro:content"
import { excerpt } from "../mdast"
import { getImage } from "astro:assets"
import type { APIContext } from "astro"

export async function GET(context: APIContext) {
  if (!context.site) throw new Error("Site URL is required for the RSS feed")
  const site = context.site
  const posts = (await getCollection("posts")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  )
  return rss({
    title: "Jan's outdoor adventures",
    description:
      "Jan's blog about adventures experienced outdoors and while travelling.",
    site,
    items: await Promise.all(
      posts.map(async post => {
        return {
          title: post.data.title,
          description: excerpt(post.body ?? ""),
          pubDate: post.data.publishdate,
          link: `/posts/${post.id}`,
          categories: post.data.categories,
          customData: `<og:image>${new URL(
            (await getImage({ src: post.data.background, width: 800 })).src,
            site
          )}</og:image>`,
        }
      })
    ),
    xmlns: {
      og: "http://ogp.me/ns#",
    },
    customData: `<lastBuildDate>${new Date(
      Date.now()
    ).toUTCString()}</lastBuildDate>`,
  })
}
