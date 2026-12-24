import test from 'node:test'
import assert from 'node:assert/strict'
import { fitJourney, width, height } from '../src/journey.js'

const stops = [
  { lat: 38.04, lon: 114.48 },
  { lat: 22.82, lon: 108.32 },
  { lat: 39.14, lon: 117.18 },
]

function checkFit(points, world = false) {
  const view = fitJourney(points, world)
  assert.equal(view.pins.length, points.length)
  assert.equal(view.legs.length, points.length - 1)
  for (const [x, y] of view.pins) {
    assert.ok(x >= 0 && x <= width && y >= 0 && y <= height)
  }
  for (const leg of view.legs) assert.doesNotMatch(leg.path, /NaN|Infinity/)
  return view
}

test('the route opens closer than the world view and keeps the order of travel', () => {
  const route = checkFit(stops)
  const world = checkFit(stops, true)
  assert.ok(route.projection.scale() > 3 * world.projection.scale())
  assert.ok(route.pins[1][1] > route.pins[0][1])
  assert.ok(route.pins[2][1] < route.pins[0][1])
})

test('adding international stops automatically widens the view', () => {
  const regional = checkFit(stops)
  for (const next of [{ lat: 48, lon: 2 }, { lat: 37, lon: -122 }, { lat: -34, lon: 151 }]) {
    const view = checkFit([...stops, next])
    assert.ok(view.projection.scale() < regional.projection.scale())
  }
})

test('stops across the date line stay together', () => {
  const pacific = [{ lat: 10, lon: 179 }, { lat: 10, lon: -179 }]
  for (const world of [true, false]) {
    const { pins: [a, b] } = checkFit(pacific, world)
    assert.ok(b[0] - a[0] > 0 && b[0] - a[0] < width / 4)
  }
})

test('a single stop or repeated location stays centered', () => {
  for (const points of [[stops[0]], [stops[0], stops[0]]]) {
    const { pins: [[x, y]] } = checkFit(points)
    assert.ok(Math.abs(x - width / 2) < .01 && Math.abs(y - height / 2) < .01)
  }
})
