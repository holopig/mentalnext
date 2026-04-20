'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

export async function registerAndSaveResult(input: {
  email: string
  password: string
  name: string
  answers: number[]
  result: string
  scores: Record<string, number>
}) {
  const payload = await getPayload({ config })

  try {
    const user = await payload.create({
      collection: 'users',
      data: {
        email: input.email,
        password: input.password,
        name: input.name,
      },
    })

    await payload.create({
      collection: 'test-results',
      data: {
        user: user.id,
        testType: 'mbti',
        result: input.result,
        scores: input.scores,
        answers: input.answers,
      },
      overrideAccess: true,
    })

    return { ok: true as const, userId: String(user.id) }
  } catch (err: unknown) {
    const msg =
      err instanceof Error ? err.message : 'Registration failed'
    return { ok: false as const, error: msg }
  }
}

export async function saveResultForUser(input: {
  userId: string
  answers: number[]
  result: string
  scores: Record<string, number>
}) {
  const payload = await getPayload({ config })

  try {
    await payload.create({
      collection: 'test-results',
      data: {
        user: input.userId,
        testType: 'mbti',
        result: input.result,
        scores: input.scores,
        answers: input.answers,
      },
      overrideAccess: true,
    })
    return { ok: true as const }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Save failed'
    return { ok: false as const, error: msg }
  }
}
