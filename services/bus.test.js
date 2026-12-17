'use strict';

const { describe, it } = require('node:test'),
  assert = require('node:assert/strict'),
  bus = require('./bus');

describe('bus', () => {
  it('does nothing when Amphora passed no bus', () => {
    bus.setBus(undefined);
    assert.doesNotThrow(() => bus.publish('saveUser', {}));
  });

  it('publishes on the bus Amphora passed in', () => {
    const published = [];

    bus.setBus({ publish: (...args) => published.push(args) });
    bus.publish('saveUser', { key: '/_users/a' });
    assert.deepEqual(published, [['saveUser', { key: '/_users/a' }]]);
    bus.setBus(undefined);
  });
});
