import type { CollectionConfig } from 'payload'

export const TestResults: CollectionConfig = {
  slug: 'test-results',
  admin: {
    useAsTitle: 'result',
    defaultColumns: ['user', 'testType', 'result', 'createdAt'],
  },
  access: {
    create: () => true,
    read: ({ req: { user } }) => {
      if (!user) return false
      return { user: { equals: user.id } }
    },
    update: () => false,
    delete: () => false,
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'testType',
      type: 'select',
      required: true,
      options: [
        { label: 'MBTI', value: 'mbti' },
        { label: 'Enneagram', value: 'enneagram' },
        { label: 'Big Five', value: 'big5' },
      ],
    },
    {
      name: 'result',
      type: 'text',
      required: true,
    },
    {
      name: 'scores',
      type: 'json',
    },
    {
      name: 'answers',
      type: 'json',
    },
  ],
  timestamps: true,
}
