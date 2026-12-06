import { withTransaction } from "../../db/pool.js";
import {
  childValues,
  replaceChildren,
  rows,
  utcNow,
} from "../../shared/db-helpers.js";

export type ProjectInput = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  imageUrl: string;
  category: string;
  color: string;
  publishedLabel: string;
  client?: string | null;
  githubUrl?: string | null;
  demoUrl?: string | null;
  fullDescription?: string | null;
  isPublished: boolean;
  publishedAtUtc?: string | null;
  tags: string[];
  technologies: { name: string; purpose: string }[];
  screenshots: string[];
  metrics: { label: string; value: string }[];
  timeline: { phase: string; description: string; duration: string }[];
  challenges: string[];
  solutions: string[];
  features: string[];
  impact: string[];
  testimonial?: { quote: string; author: string; role: string } | null;
};

const mapProject = async (row: any, detail = false): Promise<any> => {
  const result: any = {
    id: row.Id,
    slug: row.Slug,
    title: row.Title,
    summary: row.Summary,
    imageUrl: row.ImageUrl,
    category: row.Category,
    color: row.Color,
    publishedAtUtc: row.PublishedAtUtc,
    tags: await childValues("ProjectTags", "ProjectId", row.Id),
  };
  if (!detail) return result;
  const [technologies, screenshots, metrics, timeline, bullets, testimonial] =
    await Promise.all([
      rows(
        "ProjectTechnologies",
        'WHERE "ProjectId"=$1 ORDER BY "SortOrder", "Id"',
        [row.Id],
      ),
      rows(
        "ProjectScreenshots",
        'WHERE "ProjectId"=$1 ORDER BY "SortOrder", "Id"',
        [row.Id],
      ),
      rows(
        "ProjectMetrics",
        'WHERE "ProjectId"=$1 ORDER BY "SortOrder", "Id"',
        [row.Id],
      ),
      rows(
        "ProjectTimelineItems",
        'WHERE "ProjectId"=$1 ORDER BY "SortOrder", "Id"',
        [row.Id],
      ),
      rows(
        "ProjectBulletItems",
        'WHERE "ProjectId"=$1 ORDER BY "SortOrder", "Id"',
        [row.Id],
      ),
      rows("ProjectTestimonials", 'WHERE "ProjectId"=$1', [row.Id]),
    ]);
  Object.assign(result, {
    description: row.Description,
    publishedLabel: row.PublishedLabel,
    client: row.Client,
    githubUrl: row.GithubUrl,
    demoUrl: row.DemoUrl,
    fullDescription: row.FullDescription,
    technologies: technologies.map((x) => ({
      name: x.Name,
      purpose: x.Purpose,
    })),
    screenshots: screenshots.map((x) => x.Url),
    metrics: metrics.map((x) => ({ label: x.Label, value: x.Value })),
    timeline: timeline.map((x) => ({
      phase: x.Phase,
      description: x.Description,
      duration: x.Duration,
    })),
    testimonial: testimonial[0]
      ? {
          quote: testimonial[0].Quote,
          author: testimonial[0].Author,
          role: testimonial[0].Role,
        }
      : null,
  });
  for (const kind of ["challenge", "solution", "feature", "impact"])
    result[`${kind}s`] = bullets
      .filter((x) => x.Kind === kind)
      .map((x) => x.Value);
  return result;
};

export const listProjects = async (): Promise<any[]> => {
  const rowsResult = await rows(
    "Projects",
    'WHERE "IsPublished"=true ORDER BY "PublishedAtUtc" DESC, "Id" DESC',
  );
  return Promise.all(rowsResult.map((row) => mapProject(row)));
};
export const getProject = async (id: number): Promise<any | null> => {
  const result = await rows(
    "Projects",
    'WHERE "Id"=$1 AND "IsPublished"=true',
    [id],
  );
  return result[0] ? mapProject(result[0], true) : null;
};

export const saveProject = async (
  input: ProjectInput,
  id?: number,
): Promise<any> => {
  const projectId = await withTransaction(async (client) => {
    const values = [
      input.slug.trim().toLowerCase(),
      input.title.trim(),
      input.summary.trim(),
      input.description.trim(),
      input.imageUrl.trim(),
      input.category.trim(),
      input.color.trim(),
      input.publishedLabel.trim(),
      input.client?.trim() ?? null,
      input.githubUrl?.trim() ?? null,
      input.demoUrl?.trim() ?? null,
      input.fullDescription?.trim() ?? null,
      input.isPublished,
      input.publishedAtUtc ?? utcNow(),
      utcNow(),
    ];
    let savedId = id;
    if (id)
      await client.query(
        'UPDATE "Projects" SET "Slug"=$1,"Title"=$2,"Summary"=$3,"Description"=$4,"ImageUrl"=$5,"Category"=$6,"Color"=$7,"PublishedLabel"=$8,"Client"=$9,"GithubUrl"=$10,"DemoUrl"=$11,"FullDescription"=$12,"IsPublished"=$13,"PublishedAtUtc"=$14,"UpdatedAtUtc"=$15 WHERE "Id"=$16',
        [...values, id],
      );
    else {
      await client.query(
        'INSERT INTO "Projects" ("Slug","Title","Summary","Description","ImageUrl","Category","Color","PublishedLabel","Client","GithubUrl","DemoUrl","FullDescription","IsPublished","PublishedAtUtc","CreatedAtUtc","UpdatedAtUtc") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$15)',
        values,
      );
      savedId = (
        await client.query<{ Id: number }>("SELECT LAST_INSERT_ID() AS Id")
      ).rows[0].Id;
    }
    const parent = savedId!;
    await replaceChildren(
      client,
      "ProjectTags",
      "ProjectId",
      parent,
      input.tags.map((Name, SortOrder) => ({ Name: Name.trim(), SortOrder })),
    );
    await replaceChildren(
      client,
      "ProjectTechnologies",
      "ProjectId",
      parent,
      input.technologies.map((x, SortOrder) => ({
        Name: x.name.trim(),
        Purpose: x.purpose.trim(),
        SortOrder,
      })),
    );
    await replaceChildren(
      client,
      "ProjectScreenshots",
      "ProjectId",
      parent,
      input.screenshots.map((Url, SortOrder) => ({
        Url: Url.trim(),
        SortOrder,
      })),
    );
    await replaceChildren(
      client,
      "ProjectMetrics",
      "ProjectId",
      parent,
      input.metrics.map((x, SortOrder) => ({
        Label: x.label.trim(),
        Value: x.value.trim(),
        SortOrder,
      })),
    );
    await replaceChildren(
      client,
      "ProjectTimelineItems",
      "ProjectId",
      parent,
      input.timeline.map((x, SortOrder) => ({
        Phase: x.phase.trim(),
        Description: x.description.trim(),
        Duration: x.duration.trim(),
        SortOrder,
      })),
    );
    await replaceChildren(client, "ProjectBulletItems", "ProjectId", parent, [
      ...input.challenges.map((Value, SortOrder) => ({
        Kind: "challenge",
        Value: Value.trim(),
        SortOrder,
      })),
      ...input.solutions.map((Value, SortOrder) => ({
        Kind: "solution",
        Value: Value.trim(),
        SortOrder,
      })),
      ...input.features.map((Value, SortOrder) => ({
        Kind: "feature",
        Value: Value.trim(),
        SortOrder,
      })),
      ...input.impact.map((Value, SortOrder) => ({
        Kind: "impact",
        Value: Value.trim(),
        SortOrder,
      })),
    ]);
    await client.query(
      'DELETE FROM "ProjectTestimonials" WHERE "ProjectId"=$1',
      [parent],
    );
    if (input.testimonial)
      await client.query(
        'INSERT INTO "ProjectTestimonials" ("ProjectId","Quote","Author","Role","CreatedAtUtc","UpdatedAtUtc") VALUES ($1,$2,$3,$4,$5,$5)',
        [
          parent,
          input.testimonial.quote.trim(),
          input.testimonial.author.trim(),
          input.testimonial.role.trim(),
          utcNow(),
        ],
      );
    return parent;
  });
  return getProject(Number(projectId));
};
