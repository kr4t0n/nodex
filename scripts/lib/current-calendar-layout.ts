import assert from 'node:assert/strict';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect, type Page } from '@playwright/test';

const spans = [1, 30, 91, 365];

export async function writeCurrentCalendarLayout(fixture: string) {
  await writeFile(
    path.join(fixture, 'src/current-calendar-layout.tsx'),
    `import {CurrentCalendar} from './components/nodex/current-calendar/component';
export function CalendarLayout({days}:{days:number}) {
 const data=Array.from({length:days},(_,i)=>({date:new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10),value:i%7}));
 return <><CurrentCalendar data={data} thresholds={[1,3,5]} title="Days"/><p data-following>Following content</p></>;
}
`,
  );
  await writeFile(
    path.join(fixture, 'src/current-calendar-layout-client.tsx'),
    `import {createRoot,hydrateRoot} from 'react-dom/client';
import {CalendarLayout} from './current-calendar-layout';
type Frame={top:number;height:number};
declare global {interface Window {startCalendar:(hydrate:boolean)=>Promise<Frame[]>}}
window.startCalendar=(hydrate)=>new Promise(resolve=>{
 const host=document.getElementById('calendar-layout')!;
 const days=Number(host.dataset.days);
 const frames:Frame[]=[];
 const measure=()=>{
  const paragraph=host.querySelector('[data-following]');
  const box=host.querySelector('[role="region"]')?.firstElementChild;
  if(paragraph&&box)frames.push({top:paragraph.getBoundingClientRect().top,height:box.getBoundingClientRect().height});
 };
 if(hydrate)measure(); else host.replaceChildren();
 let remaining=16;
 const sample=()=>{measure();if(--remaining)requestAnimationFrame(sample);else resolve(frames);};
 requestAnimationFrame(sample);
 if(hydrate)hydrateRoot(host,<CalendarLayout days={days}/>);
 else createRoot(host).render(<CalendarLayout days={days}/>);
});
`,
  );
  await writeFile(
    path.join(fixture, 'src/current-calendar-layout-server.tsx'),
    `import {renderToString} from 'react-dom/server';
import {CalendarLayout} from './current-calendar-layout';
export const renderCalendar=(days:number)=>renderToString(<CalendarLayout days={days}/>);
`,
  );
  await writeFile(
    path.join(fixture, 'calendar-layout-build.mjs'),
    `import {build} from 'esbuild';
import {writeFile} from 'node:fs/promises';
const options={bundle:true,format:'esm',jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}};
await build({...options,entryPoints:['src/current-calendar-layout-client.tsx'],outfile:'dist/calendar-layout.js'});
await build({...options,entryPoints:['src/current-calendar-layout-server.tsx'],outfile:'calendar-layout-server.mjs',platform:'node',packages:'external'});
const {renderCalendar}=await import('./calendar-layout-server.mjs');
for(const days of ${JSON.stringify(spans)}){
 const content=renderCalendar(days);
 await writeFile('dist/calendar-'+days+'.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="tailwind.css"></head><body data-current style="margin:0;background:var(--nx-bg);color:var(--nx-ink);font-family:var(--nx-font-ui)"><main id="calendar-layout" data-days="'+days+'">'+content+'</main><script type="module" src="calendar-layout.js"></script></body></html>');
}
`,
  );
}

export async function checkCurrentCalendarLayout(page: Page, origin: string) {
  const evidence = process.env.NODEX_EVIDENCE_DIR
    ? path.join(process.env.NODEX_EVIDENCE_DIR, 'quiet-current')
    : await mkdtemp(path.join(tmpdir(), 'nodex-current-layout-'));
  await mkdir(evidence, { recursive: true });
  const records: unknown[] = [];
  for (const mode of ['light', 'dark']) {
    for (const width of [320, 660, 1100]) {
      await page.setViewportSize({ width, height: 900 });
      for (const days of spans) {
        for (const hydrate of [false, true]) {
          await page.goto(`${origin}/calendar-${days}.html`);
          await page.waitForFunction(() => 'startCalendar' in window);
          await page.evaluate(async (mode) => {
            document.body.setAttribute('data-nx-mode', mode);
            await Promise.all([
              document.fonts.load('14px "Instrument Sans Variable"'),
              document.fonts.load('14px "Onest Variable"'),
            ]);
            await document.fonts.ready;
          }, mode);
          const frames = await page.evaluate(
            (hydrate) =>
              (
                window as unknown as {
                  startCalendar: (
                    v: boolean,
                  ) => Promise<{ top: number; height: number }[]>;
                }
              ).startCalendar(hydrate),
            hydrate,
          );
          await expect(page.locator('[data-current-day]')).toHaveCount(days);
          const settled = await page
            .locator('[data-following]')
            .evaluate((n) => n.getBoundingClientRect().top);
          assert(frames.length > 1, 'Capture layout before resize settles');
          const delta = Math.max(
            ...frames.map((f) => Math.abs(f.top - settled)),
          );
          records.push({ mode, width, days, hydrate, frames, settled, delta });
          // Persist failures too: the first frame and the following paragraph expose this regression.
          await writeFile(
            path.join(evidence, 'calendar-first-frame.json'),
            JSON.stringify(records, null, 2),
          );
          assert(
            delta < 0.1,
            `${days} days at ${width}px (${mode}, ${hydrate ? 'hydration' : 'client mount'}): following content moved ${delta}px`,
          );
          const cell = await page
            .locator('[data-current-day] rect')
            .first()
            .boundingBox();
          assert(
            cell && Math.abs(cell.width - cell.height) < 0.2,
            'Cells remain square',
          );
          if (hydrate && (days === 30 || (days === 365 && width === 1100)))
            await page.screenshot({
              path: path.join(
                evidence,
                `calendar-layout-${days}-${mode}-${width}.png`,
              ),
            });
        }
      }
    }
  }
  await page.setViewportSize({ width: 900, height: 1000 });
  console.log(
    `Quiet Current: stable first-frame/SSR calendar layout for short, quarter and year spans at 320/660/1100px in both modes. Evidence: ${evidence}`,
  );
}
