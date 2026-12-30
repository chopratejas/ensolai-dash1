// Run: node --test src
import assert from 'node:assert/strict';
import test from 'node:test';
import { ROWS, daysLeft, openIn, pick, sections } from './pickListings.js';

const item = (kind, closes, fields = ['hr']) => ({ kind, closes, fields, title: kind + closes });

test('shows only open listings for the field, soonest first', () => {
  const items = [item('speak', '2027-02-01'), item('judge', '2027-01-05'), item('speak', '2027-01-01'), item('speak', '2027-01-20', ['design'])];
  assert.deepEqual(pick(items, 'hr', '2027-01-02').map((i) => i.closes), ['2027-01-05', '2027-02-01']);
});

test('one kind does not crowd out another', () => {
  const items = [...Array(9)].map((_, n) => item('speak', `2027-01-1${n}`)).concat(item('award', '2027-03-01'));
  const rows = pick(items, 'any', '2027-01-02');
  assert.equal(rows.length, ROWS);
  assert.ok(rows.some((r) => r.kind === 'award'));
});

test('the board for every field shows several fields', () => {
  const items = [...Array(9)].map((_, n) => item('speak', `2027-01-1${n}`)).concat(item('speak', '2027-03-01', ['design']));
  assert.ok(pick(items, 'any', '2027-01-02').some((r) => r.fields[0] === 'design'));
});

test('counts whole days', () => assert.equal(daysLeft('2027-01-10', '2027-01-01'), 9));

test('a field page lists every open call for that field, soonest first', () => {
  const items = [item('speak', '2027-02-01'), item('judge', '2027-01-05'), item('speak', '2027-01-01'), item('speak', '2027-01-20', ['design'])];
  assert.deepEqual(openIn(items, 'hr', '2027-01-02').map((i) => i.closes), ['2027-01-05', '2027-02-01']);
});

test('a field page puts grants with awards and leaves out empty sections', () => {
  const rows = [item('speak', '2027-01-05'), item('award', '2027-01-06'), item('grant', '2027-01-07')];
  assert.deepEqual(sections(rows).map((s) => [s.title, s.rows.length]), [['Looking for speakers', 1], ['Awards and grants to enter', 2]]);
});
