import { type SanityDocument } from "next-sanity";

import { client } from "../sanity/client";

const PHOTO_QUERY = `*[
  _type == "photo"
  && defined(slug.current)
]|order(publishedAt desc)[0...12]{_id, title, slug, publishedAt}`;

const options = { next: { revalidate: 30 } };

export default async function Home() {
  const photos = await client.fetch<SanityDocument[]>(PHOTO_QUERY);
  return (
    <main>
      <h1>Photography website</h1>

      <hr />

      {photos.map((photo) => (
        <div key={photo._id}>
          <p>{photo.title}</p>
          <p>{photo.body}</p>
        </div>
      ))}
    </main>
  );
}
