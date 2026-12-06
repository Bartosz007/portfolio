import { withTransaction } from "../../db/pool.js";
import {
  childValues,
  replaceChildren,
  rows,
  utcNow,
} from "../../shared/db-helpers.js";
export type BlogInput = {
  title: string;
  slug: string;
  excerpt: string;
  contentMarkdown: string;
  imageUrl: string;
  category: string;
  isPublished: boolean;
  publishedAtUtc?: string | null;
  tags: string[];
};
const map = async (row: any, detail = false) => ({
  id: row.Id,
  slug: row.Slug,
  title: row.Title,
  excerpt: row.Excerpt,
  ...(detail ? { contentMarkdown: row.ContentMarkdown } : {}),
  imageUrl: row.ImageUrl,
  category: row.Category,
  publishedAtUtc: row.PublishedAtUtc,
  tags: await childValues("BlogTags", "BlogPostId", row.Id),
});
export const listPosts = async () => {
  const result = await rows(
    "BlogPosts",
    'WHERE "IsPublished"=true ORDER BY "PublishedAtUtc" DESC, "Id" DESC',
  );
  return Promise.all(result.map((row) => map(row)));
};
export const getPost = async (id: number) => {
  const result = await rows(
    "BlogPosts",
    'WHERE "Id"=$1 AND "IsPublished"=true',
    [id],
  );
  return result[0] ? map(result[0], true) : null;
};
export const savePost = async (input: BlogInput, id?: number) => {
  const postId = await withTransaction(async (client) => {
    const values = [
      input.slug.trim().toLowerCase(),
      input.title.trim(),
      input.excerpt.trim(),
      input.contentMarkdown.trim(),
      input.imageUrl.trim(),
      input.category.trim(),
      input.isPublished,
      input.publishedAtUtc ?? utcNow(),
      utcNow(),
    ];
    let savedId = id;
    if (id)
      await client.query(
        'UPDATE "BlogPosts" SET "Slug"=$1,"Title"=$2,"Excerpt"=$3,"ContentMarkdown"=$4,"ImageUrl"=$5,"Category"=$6,"IsPublished"=$7,"PublishedAtUtc"=$8,"UpdatedAtUtc"=$9 WHERE "Id"=$10',
        [...values, id],
      );
    else {
      await client.query(
        'INSERT INTO "BlogPosts" ("Slug","Title","Excerpt","ContentMarkdown","ImageUrl","Category","IsPublished","PublishedAtUtc","CreatedAtUtc","UpdatedAtUtc") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$9)',
        values,
      );
      savedId = (
        await client.query<{ Id: number }>("SELECT LAST_INSERT_ID() AS Id")
      ).rows[0].Id;
    }
    await replaceChildren(
      client,
      "BlogTags",
      "BlogPostId",
      savedId!,
      input.tags.map((Name, SortOrder) => ({ Name: Name.trim(), SortOrder })),
    );
    return savedId;
  });
  return getPost(Number(postId));
};
