import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    homepage: defineCollection({
      label: 'Página inicial',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        heroImage: fields.image(),
        heroImageAlt: z.string().min(1),
        facadeImage: fields.image().optional(),
        showroomImage: fields.image().optional(),
        teamImage: fields.image().optional(),
        courtyardImage: fields.image().optional(),
      }),
    }),
    vehicles: defineCollection({
      label: 'Veículos',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        tagline: z.string().min(1),
        description: fields.textarea(),
        image: fields.image().optional(),
        href: z.string().optional(),
        available: z.boolean(),
        order: z.number(),
      }),
    }),
  },
})
