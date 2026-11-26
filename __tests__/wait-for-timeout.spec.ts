import { describe, test, expect, vi } from 'vitest'
import { waitForTimeout } from '@src/wait-for-timeout.js'
import { AbortController, AbortError } from 'extra-abort'
import { StatefulPromise, StatefulPromiseState } from 'extra-promise'
import { getErrorPromise } from 'return-style'

describe('waitForTimeout', () => {
  test('The promise resolves after the timeout', async () => {
    vi.useFakeTimers()
    try {
      const timeout = 500

      const promise = waitForTimeout(timeout)
      const statefulPromise = StatefulPromise.from(promise)
      await vi.advanceTimersByTimeAsync(499)
      const state1 = statefulPromise.state
      await vi.advanceTimersByTimeAsync(500)
      const state2 = statefulPromise.state
      const result = await promise

      expect(state1).toBe(StatefulPromiseState.Pending)
      expect(state2).toBe(StatefulPromiseState.Fulfilled)
      expect(result).toBeUndefined()
    } finally {
      vi.useRealTimers()
    }
  })

  describe('The promise rejects when the signal is aborted', () => {
    test('The signal is aborted before waiting', async () => {
      const timeout = 500
      const controller = new AbortController()
      controller.abort()

      const promise = waitForTimeout(timeout, controller.signal)
      const err = await getErrorPromise(promise)

      expect(err).toBeInstanceOf(AbortError)
    })

    test('The signal is aborted after waiting', async () => {
      const timeout = 500
      const controller = new AbortController()
      controller.abort()

      const promise = waitForTimeout(timeout, controller.signal)
      queueMicrotask(() => controller.abort())
      const err = await getErrorPromise(promise)

      expect(err).toBeInstanceOf(AbortError)
    })
  })
})
