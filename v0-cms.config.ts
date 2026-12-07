import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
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
