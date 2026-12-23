# Sanity content revalidation

The web app caches published content for 60 seconds as a backup. Publishing can
also invalidate the relevant Next.js cache tag through a signed webhook.

1. Set `SANITY_REVALIDATE_SECRET` in the web deployment environment to a
   randomly generated secret of at least 32 characters. Use the same value as
   the webhook signing secret in Sanity Manage. Keep it server-side.
2. Create a Sanity webhook for the production dataset pointing to
   `https://<web-domain>/api/sanity/revalidate`. Enable create, update and
   delete events and exclude drafts and release versions.
3. Use this filter
   ```groq
   coalesce(after()._type, before()._type) in
     ["post", "author", "category", "blogSettings", "faq", "legalPage"] &&
   !(coalesce(after()._id, before()._id) in path("drafts.**")) &&
   !(coalesce(after()._id, before()._id) in path("versions.**"))
   ```
4. Use this projection
   ```groq
   {"_type": coalesce(after()._type, before()._type)}
   ```
5. Publish a test edit and check the webhook delivery response and the affected
   page. A successful response identifies the invalidated cache tag.

Post, author, category and blog settings changes invalidate the blog cache.
FAQ and legal page changes invalidate their respective caches. The handler
validates the signature and only accepts the listed document types. Sanity's
webhook helper waits briefly for content consistency. CDN propagation can
still introduce a short delay. Open browser tabs require navigation or refresh
to see updated content.
