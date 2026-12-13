import test from 'node:test';
import assert from 'node:assert/strict';
import {compareEmissionFactors} from '../src/index.mjs';
test('alternate factors cannot duplicate an identifier with padding',()=>{
  const base={id:'f',activityUnit:'kWh',kgCO2ePerUnit:1};
  assert.throws(()=>compareEmissionFactors({quantity:1,activityUnit:'kWh',factors:[base,{...base,id:' f '}]}));
  const result=compareEmissionFactors({quantity:2,activityUnit:'kWh',factors:[base,{...base,id:' g ',kgCO2ePerUnit:3}]});
  assert.deepEqual(result.estimateRangeKgCO2e,[2,6]);
  assert.equal(result.estimates[1].factorId,' g ');
});
