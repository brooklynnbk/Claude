import { atlasBrief } from '../../shared/atlas.ts';
import type { HabitsState, ISODate, Order, Todo } from '../../shared/types.ts';
import { Icon } from './Icon.tsx';

export function AtlasBrief({ today, todos, orders, habits, unavailable = false }: {
  today: ISODate;
  todos?: Todo[];
  orders?: Order[];
  habits?: HabitsState;
  unavailable?: boolean;
}) {
  const b = atlasBrief(today, todos, orders, habits);
  return (
    <section className="atlas-brief" aria-label="Atlas daily focus">
      <div className="atlas-brief-head">
        <div className="atlas-symbol" aria-hidden><Icon name="sparkle" size={20} /></div>
        <div>
          <h2>Atlas · Daily focus</h2>
          <p>One thing at a time.</p>
        </div>
      </div>
      <div className="atlas-focus-list">
        <a href="#/todos" className="atlas-focus-row">
          <span><strong>Tasks</strong><small>{b.tasksDue === undefined ? 'Not available yet' : b.nextTask ?? 'Nothing due today'}</small></span>
          <span className="atlas-count">{b.tasksDue ?? '—'}</span>
        </a>
        <a href="#/orders" className="atlas-focus-row">
          <span><strong>Sticker orders</strong><small>{b.ordersDue === undefined ? 'Not available yet' : b.nextOrder ? `${b.nextOrder}${b.overdueOrders ? ' · overdue orders first' : ''}` : 'No open orders due today'}</small></span>
          <span className="atlas-count">{b.ordersDue ?? '—'}</span>
        </a>
        <a href="#/habits" className="atlas-focus-row">
          <span><strong>Habits</strong><small>{b.habitsRemaining === undefined ? 'Not available yet' : b.nextHabit ?? 'No scheduled habits remaining'}</small></span>
          <span className="atlas-count">{b.habitsRemaining ?? '—'}</span>
        </a>
      </div>
      {unavailable && <p className="small atlas-note">Some data couldn't load. Check the sections below.</p>}
    </section>
  );
}
