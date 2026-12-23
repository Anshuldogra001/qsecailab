// Content collections. Every list on the site is read from a YAML file in
// src/data/ and checked against the schema below when the site is built.
// A typo in a data file (for example an unknown theme tag) stops the build
// with a message that names the file and the field.

import { defineCollection, reference } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const themeId = z.enum(['pqc', '5g6g', 'ai', 'privacy']);
const yearMonth = z
  .string()
  .regex(/^\d{4}-\d{2}(-\d{2})?$/, 'Use YYYY-MM or YYYY-MM-DD, e.g. 2026-07');

const publications = defineCollection({
  loader: file('src/data/publications.yaml'),
  schema: z.object({
    type: z.enum(['journal', 'conference', 'chapter']),
    title: z.string().min(5),
    authors: z.array(z.string().min(2)).min(1),
    venue: z.string(),
    year: z.number().int().min(1990).max(2100).optional(),
    location: z.string().optional(),
    volume: z.string().optional(),
    number: z.string().optional(),
    pages: z.string().optional(),
    article: z.string().optional(),
    publisher: z.string().optional(),
    note: z.string().optional(),
    doi: z
      .string()
      .regex(/^10\.\d{4,9}\/\S+$/, 'Give only the DOI, e.g. 10.1109/TIFS.2025.3632234')
      .optional(),
    themes: z.array(themeId).min(1),
  }),
});

const themes = defineCollection({
  loader: file('src/data/themes.yaml'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    shortTitle: z.string(),
    color: z.enum(['blue', 'azure', 'violet', 'gold']),
    summary: z.string(),
    topics: z.array(z.string()).min(1),
    relatedPaper: reference('publications'),
  }),
});

const projects = defineCollection({
  loader: file('src/data/projects.yaml'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    shortTitle: z.string(),
    funder: z.string(),
    funderShort: z.string(),
    scheme: z.string().optional(),
    role: z.string(),
    status: z.enum(['ongoing', 'completed', 'awarded']),
    period: z.string().optional(),
    host: z.string().optional(),
    themes: z.array(themeId).min(1),
  }),
});

const link = z.object({ label: z.string(), url: z.url(), kind: z.string().optional() });

const people = defineCollection({
  loader: file('src/data/people.yaml'),
  schema: z.object({
    group: z.enum(['head', 'phd', 'ms', 'alumni']),
    order: z.number(),
    name: z.string(),
    role: z.string(),
    institute: z.string().optional(),
    topic: z.string().optional(),
    note: z.string().optional(),
    photo: z.string().optional(),
    profile: z.boolean().optional(),
    links: z.array(link).optional(),
  }),
});

const profiles = defineCollection({
  loader: file('src/data/profile.yaml'),
  schema: z.object({
    name: z.string(),
    position: z.string(),
    department: z.string(),
    institute: z.string(),
    email: z.email(),
    photo: z.string().optional(),
    bio: z.string(),
    links: z.array(link),
    experience: z.array(z.object({ role: z.string(), place: z.string(), period: z.string() })),
    education: z.array(
      z.object({ degree: z.string(), place: z.string(), period: z.string(), detail: z.string().optional() }),
    ),
    teaching: z.array(z.object({ place: z.string(), period: z.string(), courses: z.array(z.string()) })),
    awards: z.array(z.string()),
    service: z.array(z.string()),
  }),
});

const collaborators = defineCollection({
  loader: file('src/data/collaborators.yaml'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    institution: z.string(),
    country: z.string().optional(),
  }),
});

const news = defineCollection({
  loader: file('src/data/news.yaml'),
  schema: z.object({
    date: yearMonth,
    kind: z.enum(['paper', 'talk', 'visit', 'grant', 'people']),
    title: z.string(),
    body: z.string().optional(),
    link: z.string().optional(),
  }),
});

const talks = defineCollection({
  loader: file('src/data/talks.yaml'),
  schema: z.object({
    kind: z.enum(['talk', 'visit']),
    date: yearMonth,
    end: yearMonth.optional(),
    place: z.string(),
    country: z.string().optional(),
    title: z.string(),
    detail: z.string().optional(),
  }),
});

export const collections = { publications, themes, projects, people, profiles, collaborators, news, talks };
