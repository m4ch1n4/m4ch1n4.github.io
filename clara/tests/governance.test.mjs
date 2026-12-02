import test from 'node:test';import assert from 'node:assert/strict';import {validate,markets} from '../data/markets.mjs';
const ready={asset:true,claim:true,venue:true,review:true};
for(const [market,m] of Object.entries(markets))test(`${market} permitted product and locale`,()=>assert.deepEqual(validate({market,product:m.products[1],locale:m.locale,...ready}),[]));
for(const market of ['AR','US'])test(`${market} rejects local issuance claim`,()=>assert.ok(validate({market,product:'cards',locale:markets[market].locale,...ready}).includes('product')));
test('wrong locale and missing approval',()=>assert.deepEqual(validate({market:'BR',product:'spend',locale:'es-MX'}),['language','asset','claim','venue','review']));
