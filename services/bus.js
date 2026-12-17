'use strict';

let bus; // Event bus passed from Amphora (other services, like search, listen to it). Assigned value at initialization

/**
 * Publishes an event on the bus, when Amphora passed one in.
 * @param {string} event
 * @param {Object} data
 */
function publish(event, data) {
  if (bus) {
    bus.publish(event, data);
  }
}

module.exports.publish = publish;
module.exports.setBus = value => bus = value;
