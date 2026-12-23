import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fresh,advance,change,valid} from './model.js'
const s=fresh(),t=s.items[0]
test('blocks premature closure',()=>assert.equal(change(t,'finish').done,false))
test('acceptance records owner',()=>assert.equal(change(t,'accept').ack,t.owner))
test('finish then reopen',()=>assert.equal(change(change(change(t,'accept'),'finish'),'reopen').done,false))
test('carry open work only',()=>assert.equal(advance(s).items.length,3))
test('renew ownership',()=>assert.ok(advance(s).items.every(t=>!t.ack&&t.carried>0)))
test('file round trip',()=>assert.ok(valid(JSON.parse(JSON.stringify(s)))))
test('reject duplicate identities',()=>assert.equal(valid({...s,items:[t,t]}),false))
