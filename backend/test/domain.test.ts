import assert from 'node:assert/strict'
import test from 'node:test'
import { canTransition, isCurrentSource } from '../src/domain.js'

test('application transitions allow only the documented forward moves', () => {
  assert.equal(canTransition('applied', 'interviewing'), true)
  assert.equal(canTransition('applied', 'withdrawn'), true)
  assert.equal(canTransition('interviewing', 'offer'), true)
  assert.equal(canTransition('interviewing', 'applied'), false)
  assert.equal(canTransition('offer', 'interviewing'), false)
  assert.equal(canTransition('rejected', 'offer'), false)
})

test('unchanged status is idempotent', () => {
  assert.equal(canTransition('applied', 'applied'), true)
})

test('AI source is current only when resume identity and both versions match', () => {
  const result = { sourceResumeId: 'r1', sourceTextVersion: 3, sourceDescriptionVersion: 2 }
  assert.equal(isCurrentSource(result, { resumeId: 'r1', textVersion: 3, descriptionVersion: 2 }), true)
  assert.equal(isCurrentSource(result, { resumeId: 'r1', textVersion: 4, descriptionVersion: 2 }), false)
  assert.equal(isCurrentSource(result, { resumeId: 'r2', textVersion: 3, descriptionVersion: 2 }), false)
  assert.equal(isCurrentSource(result, { resumeId: 'r1', textVersion: 3, descriptionVersion: 3 }), false)
})
