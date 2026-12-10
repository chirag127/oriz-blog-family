---
okf_version: "0.3"
title: Oriz Family blog hub knowledge
description: Content layout, frontmatter, migration record and decisions for the family hub at oriz.in/blog/family/.
license: "MIT"
---

# Oriz Family blog hub knowledge

The family hub covers family money and paperwork, parenting, weddings, relationships, senior care and pets. Posts are MDX under `content/<category>/<subcategory>/<slug>.mdx`. Post URLs stay flat at `/blog/<slug>/` through the frontmatter `slug`.

- [Decisions](decisions.md): taxonomy, layout, frontmatter, YMYL and sensitive rules, migration choices.
- `../migration.json`: every old item that belongs to this hub, with status `migrated`, `merged` or `pending`.

- [Site](site.md): Next.js 16 static export, fumadocs-mdx macro collection, URLs, checks and the workers.dev deploy.
