import { isDone, isScheduled } from './habits.ts';
import { dueNow } from './todos.ts';
import type { HabitsState, ISODate, Order, Todo } from './types.ts';

/** A private, deterministic briefing. No user data leaves HQ. */
export function atlasBrief(today: ISODate, todos?: Todo[], orders?: Order[], habits?: HabitsState) {
  const tasks = todos && dueNow(todos, today);
  const openOrders = orders?.filter((order) => order.status !== 'shipped' && order.dueDate <= today);
  const nextOrder = openOrders?.slice().sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.createdAt.localeCompare(b.createdAt))[0];
  const dueHabits = habits?.habits.filter((habit) => !habit.archived && isScheduled(habit, today));
  const remainingHabits = habits && dueHabits?.filter((habit) => !isDone(habits, habit.id, today));

  return {
    tasksDue: tasks?.length,
    nextTask: tasks?.[0]?.title,
    ordersDue: openOrders?.length,
    nextOrder: nextOrder?.customer,
    overdueOrders: openOrders?.filter((order) => order.dueDate < today).length,
    habitsRemaining: remainingHabits?.length,
    nextHabit: remainingHabits?.[0]?.name,
  };
}
