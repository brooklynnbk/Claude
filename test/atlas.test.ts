import { describe, expect, it } from 'vitest';
import { atlasBrief } from '../shared/atlas.ts';
import type { Habit, Todo, Order } from '../shared/types.ts';

const today = '2026-12-31';
const todo = (id: string, dueDate?: string, done = false): Todo => ({id, title: id, dueDate, done, starred: false, createdAt: '2026-12-01'});
const order = (id: string, dueDate: string, status: Order['status'] = 'todo'): Order => ({id, customer: id, dueDate, status, items: [], createdAt: '2026-12-01'});
const habit = (id: string, days: number[] = [], archived = false): Habit => ({id, name:id, emoji:'✓', days, archived, createdAt:'2026-12-01'});

describe('Atlas daily focus', () => {
  it('prioritizes overdue open tasks and orders, excluding future and completed work', () => {
    const b = atlasBrief(today, [todo('Today', today), todo('Overdue', '2026-12-30'), todo('Done', today, true), todo('Future', '2027-01-01'), todo('Someday')],
      [order('Today', today), order('Overdue', '2026-12-29', 'packed'), order('Shipped', today, 'shipped'), order('Future', '2027-01-01')]);
    expect(b).toMatchObject({tasksDue: 2, nextTask: 'Overdue', ordersDue: 2, nextOrder: 'Overdue', overdueOrders: 1});
  });
  it('counts only scheduled, active, unchecked habits', () => {
    expect(atlasBrief(today, [], [], {habits:[habit('Done'), habit('Remaining'), habit('Monday',[1]), habit('Archived',[],true)],log:{[today]:['Done']}})).toMatchObject({habitsRemaining:1,nextHabit:'Remaining'});
  });
  it('distinguishes unavailable data from an empty list', () => {
    expect(atlasBrief(today)).toMatchObject({tasksDue:undefined,ordersDue:undefined,habitsRemaining:undefined});
    expect(atlasBrief(today,[],[],{habits:[],log:{}})).toMatchObject({tasksDue:0,ordersDue:0,habitsRemaining:0});
  });
});
