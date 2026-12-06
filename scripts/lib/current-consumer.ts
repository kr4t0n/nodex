import assert from 'node:assert/strict';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect, type Page } from '@playwright/test';

export const CURRENT_CONSUMER_SOURCE = `import {useEffect,useState} from 'react';
import {CurrentArea} from './components/nodex/current-area/component';
import {CurrentCalendar} from './components/nodex/current-calendar/component';
import {CurrentCapacity} from './components/nodex/current-capacity/component';
const date=(i:number)=>new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10);
const area=Array.from({length:100},(_,i)=>({date:date(i),value:i===50?null:20+i%12}));
const calendar=Array.from({length:365},(_,i)=>({date:date(i),value:[0,1,5,6,10,11,15,16,null][i%9]!}));
const capacity=[{id:'zero',label:'Empty room',used:0,total:100},{id:'half',label:'Half occupied',used:50,total:100},{id:'over',label:'Over capacity',used:125,total:100},{id:'missing',label:'No reading',used:null,total:100},{id:'no-total',label:'No capacity',used:5,total:0}];
export function CurrentConsumer(){
 const [state,setState]=useState('normal');useEffect(()=>{(window as unknown as {nodexCurrent:{setState:typeof setState}}).nodexCurrent={setState};},[]);
 let a=area.map(d=>({...d})),c=calendar.map(d=>({...d})),b=capacity.map(d=>({...d}));let thresholds:[number,number,number]=[5,10,15];
 if(state==='empty'){a=[];c=[];b=[];}
 if(state==='zero'){a=a.map(d=>({...d,value:0}));c=c.map(d=>({...d,value:0}));b=b.map(d=>({...d,used:0,total:100}));}
 if(state==='missing'){a=a.map(d=>({...d,value:NaN}));c=c.map(d=>({...d,value:NaN}));b=b.map(d=>({...d,used:Infinity}));}
 if(state==='invalid'){a[1]!.date=a[0]!.date;c[0]!.date='2026-02-30';b[1]!.used=-1;}
 if(state==='thresholds'){thresholds=[10,5,15];}
 if(state==='small'){a=a.map((d,i)=>({...d,value:(i%3)*0.0001}));}
 if(state==='isolated'){a=[{date:date(0),value:1},{date:date(4),value:2}];}
 if(state==='fraction'){b[1]!.used=0.0001;b[2]!.used=100.04;}
 if(state==='single'){a=a.slice(0,1);c=c.slice(0,1);b=b.slice(1,2);}
 if(state==='gaps'){a=[{date:date(0),value:0},{date:date(1),value:10},{date:date(4),value:20},{date:date(5),value:30}];c=c.filter((_,i)=>i!==4);}
 if(state==='long'){b[1]!.label='North room with an exceptionally long occupancy label WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW';b[2]!.used=123456789;}
 return <section data-current id="current-consumer" data-state={state} className="mx-auto w-full max-w-[660px] bg-[var(--nx-bg)]">
  <CurrentArea data={a} title="Daily trend" unit="visits"/>
  <CurrentCalendar data={c} thresholds={thresholds} title="Daily activity" unit="visits"/>
  <CurrentCapacity data={b} title="Capacity" unit="places"/>
  <div data-current id="current-sibling"><CurrentArea data={area} title="Independent trend"/></div>
 </section>;
}
`;

export async function checkCurrentConsumer(page: Page) {
  const evidence = process.env.NODEX_EVIDENCE_DIR
    ? path.join(process.env.NODEX_EVIDENCE_DIR, 'quiet-current')
    : await mkdtemp(path.join(tmpdir(), 'nodex-current-'));
  await mkdir(evidence, { recursive: true });
  const root = page.locator('#current-consumer');
  const area = root.locator('[data-nx-chart="current-area"]').first();
  const calendar = root.locator('[data-nx-chart="current-calendar"]');
  const capacity = root.locator('[data-nx-chart="current-capacity"]');
  const line = area.locator('.recharts-area-curve');
  const setState = async (state: string) => {
    await page.evaluate(
      (state) =>
        (
          window as unknown as {
            nodexCurrent: { setState: (v: string) => void };
          }
        ).nodexCurrent.setState(state),
      state,
    );
    await expect(root).toHaveAttribute('data-state', state);
  };
  const records: unknown[] = [];
  for (const mode of ['light', 'dark']) {
    const primitives = page.locator(
      `#primitives-quiet-current${mode === 'dark' ? '-dark' : ''}-original`,
    );
    const parent = primitives.locator('..');
    await parent.evaluate((n) => ((n as HTMLElement).style.display = 'block'));
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      await parent.evaluate(
        (n) => ((n as HTMLElement).style.width = 'min(660px, 100vw)'),
      );
      await expect(primitives.locator('[data-primitive]')).toHaveCount(24);
      await expect(primitives.locator('.nx-card__title')).toHaveCSS(
        'font-family',
        /Onest/,
      );
      await expect(primitives.locator('.nx-input').first()).toHaveCSS(
        'font-family',
        /Instrument Sans/,
      );
      assert(
        await primitives.evaluate((n) => n.scrollWidth <= n.clientWidth),
        'The primitive composition fits the narrow scope',
      );
      await primitives.screenshot({
        path: path.join(evidence, `primitives-${mode}-${width}.png`),
      });
      await primitives.getByRole('button', { name: 'Review settings' }).click();
      const dialog = primitives.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await page.screenshot({
        path: path.join(evidence, `dialog-${mode}-${width}.png`),
      });
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    }
    await primitives.evaluate((n) =>
      (n as HTMLElement).style.removeProperty('width'),
    );
    await parent.evaluate((n) => {
      (n as HTMLElement).style.removeProperty('display');
      (n as HTMLElement).style.removeProperty('width');
    });
  }
  await page.setViewportSize({ width: 900, height: 1000 });

  await expect(calendar.locator('[data-current-day]')).toHaveCount(365);
  assert.deepEqual(
    await calendar
      .locator('[data-current-bucket]')
      .evaluateAll((nodes) =>
        nodes.slice(0, 9).map((n) => n.getAttribute('data-current-bucket')),
      ),
    ['0', '1', '1', '2', '2', '3', '3', '4', '0'],
  );
  await expect(
    calendar.locator('[data-current-value="missing"] line'),
  ).toHaveCount(40);
  await expect(capacity.locator('[data-current-row="over"]')).toContainText(
    '125% · Over capacity',
  );
  await expect(capacity.locator('[data-current-row="missing"]')).toContainText(
    'Unavailable',
  );
  await expect(capacity.locator('[data-current-row="no-total"]')).toContainText(
    'Unavailable',
  );
  const ratio = await capacity.evaluate((chart) => {
    const half = chart
      .querySelector('[data-current-capacity="half"]')!
      .getBoundingClientRect().width;
    const full = chart
      .querySelector('[data-current-capacity="over"]')!
      .getBoundingClientRect().width;
    return half / full;
  });
  assert(
    Math.abs(ratio - 0.5) < 0.001,
    'Half capacity is half the full track, while an over-capacity reading fills it',
  );
  await expect(capacity.locator('[data-current-capacity="half"]')).toHaveCSS(
    'rx',
    '3px',
  );
  await expect(capacity.locator('[data-current-track="half"]')).toHaveCSS(
    'rx',
    '3px',
  );
  const svg = area.locator('svg.recharts-surface');
  await svg.focus();
  await svg.press('ArrowRight');
  await expect(area.getByRole('status')).toContainText('Jan 2, 2026');
  await expect(area.getByRole('status')).toContainText('21 visits');
  const saved = await svg.elementHandle();
  const initialCurve = await line.getAttribute('d');
  const siblingPaint = await root
    .locator('#current-sibling .recharts-area-curve')
    .evaluate((n) => getComputedStyle(n).stroke);
  for (const mode of ['light', 'dark']) {
    await root.evaluate(
      (n, mode) => n.setAttribute('data-nx-mode', mode),
      mode,
    );
    await expect(root).toHaveCSS('color-scheme', mode);
    await expect(line).toHaveCSS(
      'stroke',
      mode === 'light' ? 'rgb(4, 120, 87)' : 'rgb(52, 211, 153)',
    );
    assert(
      await svg.evaluate((n, saved) => n === saved, saved),
      'Mode switching preserves the mounted chart',
    );
    await expect(svg).toBeFocused();
    await expect(area.getByRole('status')).toContainText('Jan 2, 2026');
    assert.equal(await line.getAttribute('d'), initialCurve);
    assert.equal(
      await root
        .locator('#current-sibling .recharts-area-curve')
        .evaluate((n) => getComputedStyle(n).stroke),
      siblingPaint,
      'Nested language boundaries reset to their default',
    );
    const stops = await area
      .locator('linearGradient stop')
      .evaluateAll((nodes) =>
        nodes.map((n) => ({
          color: getComputedStyle(n).stopColor,
          opacity: getComputedStyle(n).stopOpacity,
        })),
      );
    assert.deepEqual(
      stops.map((s) => s.opacity),
      ['0.22', '0'],
    );
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      await root.evaluate(
        (n) => ((n as HTMLElement).style.width = 'min(660px, 100vw)'),
      );
      await expect
        .poll(() => root.evaluate((n) => n.clientWidth))
        .toBe(Math.min(width, 660));
      await expect(async () => {
        const cell = await calendar
          .locator('[data-current-day] rect')
          .first()
          .boundingBox();
        assert(
          cell && Math.abs(cell.width - cell.height) < 0.2,
          'Calendar cells stay square',
        );
      }).toPass();
      const layout = await root.evaluate((n) => {
        const cells = [...n.querySelectorAll('[data-current-day] rect')]
          .slice(0, 8)
          .map((n) => {
            const b = n.getBoundingClientRect();
            return { x: b.x, y: b.y, width: b.width, height: b.height };
          });
        const scroller = n.querySelector(
          '[aria-label="Daily activity calendar"]',
        )!;
        return {
          width: n.clientWidth,
          scroll: n.scrollWidth,
          calendarClient: scroller.clientWidth,
          calendarScroll: scroller.scrollWidth,
          cells,
        };
      });
      assert.equal(
        layout.width,
        layout.scroll,
        'Charts must not overflow their host',
      );
      assert(
        Math.abs(
          layout.cells[1]!.y - layout.cells[0]!.y - layout.cells[0]!.height - 2,
        ) < 0.1,
        'Calendar gap remains 2px',
      );
      if (width === 320)
        assert(
          layout.calendarScroll > layout.calendarClient,
          'A full year retains local scrolling on narrow screens',
        );
      records.push({ mode, width, stops, layout });
      await root.screenshot({
        path: path.join(evidence, `${mode}-${width}.png`),
      });
    }
    await page.setViewportSize({ width: 900, height: 1000 });
    // Restore keyboard focus after viewport captures without resetting the active reading.
    await svg.focus();
  }
  await page.setViewportSize({ width: 320, height: 1000 });
  const scroll = calendar.getByRole('region', {
    name: 'Daily activity calendar',
  });
  await scroll.focus();
  await scroll.press('ArrowRight');
  await expect
    .poll(() => scroll.evaluate((n) => n.scrollLeft))
    .toBeGreaterThan(0);
  await scroll.evaluate((n) => (n.scrollLeft = 0));
  await page.setViewportSize({ width: 900, height: 1000 });
  await calendar.locator('svg.recharts-surface').focus();
  await calendar.locator('svg.recharts-surface').press('ArrowRight');
  await expect(calendar.getByRole('status')).toContainText('Jan 2, 2026');
  await expect(calendar.getByRole('status')).toContainText('1 visits');
  await page.setViewportSize({ width: 320, height: 1000 });
  let currentIndex = 1;
  for (const [index, date] of [
    [40, 'Feb 10, 2026'],
    [220, 'Aug 9, 2026'],
    [364, 'Dec 31, 2026'],
  ] as const) {
    for (; currentIndex < index; currentIndex++)
      await calendar.locator('svg.recharts-surface').press('ArrowRight');
    await expect(calendar.getByRole('status')).toContainText(date);
    await expect(async () => {
      const bounds = await calendar.evaluate((chart, index) => {
        const region = chart
          .querySelector('[role="region"]')!
          .getBoundingClientRect();
        const tip = chart
          .querySelector('[role="status"]')!
          .getBoundingClientRect();
        const day = Date.UTC(2026, 0, 1) / 86400000 + index;
        const mark = chart
          .querySelector(`[data-current-day="${day}"]`)!
          .getBoundingClientRect();
        return {
          region: { left: region.left, right: region.right },
          tip: { left: tip.left, right: tip.right },
          mark: { left: mark.left, right: mark.right },
        };
      }, index);
      assert(
        bounds.tip.left >= bounds.region.left - 1 &&
          bounds.tip.right <= bounds.region.right + 1,
        'Keyboard reading stays inside the calendar viewport',
      );
      assert(
        bounds.mark.left >= bounds.region.left - 1 &&
          bounds.mark.right <= bounds.region.right + 1,
        'The inspected date stays inside the calendar viewport',
      );
    }).toPass({ timeout: 5000 });
  }
  await calendar.screenshot({
    path: path.join(evidence, 'calendar-keyboard-end-320.png'),
  });
  await calendar.getByRole('region').evaluate((n) => (n.scrollLeft = 0));
  await page.setViewportSize({ width: 900, height: 1000 });
  const capacitySvg = capacity.locator(
    '[data-current-row="half"] svg.recharts-surface',
  );
  await capacitySvg.focus();
  await capacitySvg.press('ArrowRight');
  await expect(capacity.getByRole('status')).toContainText('50 / 100 places');
  await root.evaluate((n) => {
    const chart = n.querySelector(
      '[data-nx-chart="current-area"]',
    ) as HTMLElement;
    chart.style.setProperty('--nx-dataLine', '#9933CC');
    chart.style.setProperty('--nx-dataAccent', '#9933CC');
  });
  await expect(line).toHaveCSS('stroke', 'rgb(153, 51, 204)');
  await expect(area.locator('linearGradient stop').first()).toHaveCSS(
    'stop-color',
    'rgb(153, 51, 204)',
  );
  assert.equal(
    await root
      .locator('#current-sibling .recharts-area-curve')
      .evaluate((n) => getComputedStyle(n).stroke),
    siblingPaint,
  );
  await area.evaluate((n) => (n as HTMLElement).removeAttribute('style'));
  for (const motion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion: motion });
    assert.equal(
      await root.evaluate((n) => n.getAnimations({ subtree: true }).length),
      0,
      'Static source charts never introduce entrance animations',
    );
  }
  for (const state of ['empty', 'missing', 'invalid']) {
    await setState(state);
    await expect(area.getByRole('status')).toHaveText(
      state === 'empty'
        ? 'No observations'
        : state === 'missing'
          ? 'Unavailable'
          : 'Invalid observations',
    );
    if (state === 'missing')
      await expect(
        calendar.locator('[data-current-value="missing"]'),
      ).toHaveCount(365);
    else
      await expect(calendar.getByRole('status')).toHaveText(
        state === 'empty' ? 'No observations' : 'Invalid observations',
      );
    if (state === 'missing')
      await expect(
        capacity.getByText('Unavailable', { exact: true }),
      ).toHaveCount(5);
    else
      await expect(capacity.getByRole('status')).toHaveText(
        state === 'empty' ? 'No capacities' : 'Invalid capacities',
      );
  }
  await setState('thresholds');
  await expect(calendar.getByRole('status')).toHaveText('Invalid observations');
  await setState('single');
  await expect(area.locator('[data-current-observation]')).toHaveCount(1);
  await expect(calendar.locator('[data-current-day]')).toHaveCount(1);
  await setState('small');
  // Recharts portals ticks outside the logical axis group; inspect the rendered labels.
  await expect(area.getByText('1E-4', { exact: true })).toHaveCount(1);
  assert(
    await line.evaluate(
      (n) => (n as SVGGraphicsElement).getBBox().height > 100,
    ),
    'Fractional measurements retain their range instead of collapsing into zero',
  );
  await setState('isolated');
  await expect(area.locator('[data-current-observation]')).toHaveCount(2);
  await setState('fraction');
  await expect(capacity.locator('[data-current-row="half"]')).toContainText(
    '0.0001%',
  );
  await expect(capacity.locator('[data-current-row="over"]')).toContainText(
    '100.04% · Over capacity',
  );
  await setState('zero');
  await expect(calendar.locator('[data-current-bucket="0"]')).toHaveCount(365);
  await expect(capacity.getByText('0%', { exact: true })).toHaveCount(5);
  await setState('gaps');
  await expect.poll(() => line.getAttribute('d')).toMatch(/^M.*M/);
  await expect(calendar.locator('[data-current-value="missing"]')).toHaveCount(
    41,
  );
  await setState('long');
  await page.setViewportSize({ width: 320, height: 1000 });
  await expect(capacity.locator('[data-current-row="over"]')).toContainText(
    '123,456,789% · Over capacity',
  );
  assert(
    await capacity.evaluate((n) => n.scrollWidth <= n.clientWidth),
    'Long labels and values wrap within the chart',
  );
  await capacity.screenshot({
    path: path.join(evidence, 'long-capacity-320.png'),
  });
  await setState('normal');
  await root.evaluate((n) => {
    n.removeAttribute('data-nx-mode');
    (n as HTMLElement).style.removeProperty('width');
  });
  await page.setViewportSize({ width: 900, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await writeFile(
    path.join(evidence, 'measurements.json'),
    JSON.stringify(records, null, 2),
  );
  console.log(
    `Quiet Current: copied charts, numeric ratios, bucket boundaries, gaps/zero/missing/invalid data, both modes, keyboard inspection, scoped paint, static motion and mobile containment. Evidence: ${evidence}`,
  );
}
