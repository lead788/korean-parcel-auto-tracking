'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	trackParcelAuto: { path: "/rest/parcel_tracking_auto", method: "POST" },
};

/** 택배 배송조회(자동) */
function trackParcelAuto(input, options) {
	return request(OPS.trackParcelAuto, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		trackParcelAuto: bind(trackParcelAuto),
	};
}

module.exports = trackParcelAuto;
module.exports.default = trackParcelAuto;
Object.assign(module.exports, { trackParcelAuto, createClient, ApickError });
