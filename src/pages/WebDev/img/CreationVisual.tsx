import type { Icon as TablerIcon } from '@tabler/icons-react';

import classes from './CreationVisual.module.css';

type IconType = TablerIcon;

export type CreationLayout = 'hero' | 'grid' | 'dashboard' | 'phone';

interface CreationVisualProps {
  icon: IconType;
  layout: CreationLayout;
  label: string;
  accent?: 'mint' | 'peach' | 'lavender';
  chips?: string[];
}

/** Flat wireframe illustration matching the existing "What I Create" artwork palette */
export function CreationVisual({
  icon: Icon,
  layout,
  label,
  accent = 'mint',
  chips = [],
}: CreationVisualProps) {
  const accentClass = classes[accent];

  if (layout === 'phone') {
    return (
      <div className={classes.stage} aria-hidden>
        <div className={classes.phone}>
          <div className={classes.notch} />
          <div className={`${classes.tile} ${accentClass} ${classes.phoneHero}`}>
            <Icon size={34} stroke={1.6} className={classes.icon} />
          </div>
          <div className={classes.line} />
          <div className={`${classes.line} ${classes.short}`} />
          <div className={classes.cta}>{label}</div>
          <div className={classes.tabBar}>
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className={classes.phoneSide}>
          {chips.map((chip) => (
            <div key={chip} className={classes.chip}>
              {chip}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={classes.stage} aria-hidden>
      <div className={classes.browser}>
        <div className={classes.bar}>
          <span />
          <span />
          <span />
        </div>
        {layout === 'dashboard' ? (
          <div className={classes.dashboard}>
            <div className={classes.sidebar}>
              <div className={`${classes.tile} ${accentClass} ${classes.sideIcon}`}>
                <Icon size={20} stroke={1.6} className={classes.icon} />
              </div>
              <div className={classes.line} />
              <div className={classes.line} />
              <div className={`${classes.line} ${classes.short}`} />
            </div>
            <div className={classes.main}>
              <div className={classes.stats}>
                {chips.map((chip) => (
                  <div key={chip} className={classes.stat}>
                    {chip}
                  </div>
                ))}
              </div>
              <div className={classes.chart}>
                {[40, 65, 50, 80, 60, 90, 72].map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} className={i % 2 ? accentClass : ''} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className={classes.body}>
            <div className={classes.heroRow}>
              <div className={`${classes.tile} ${accentClass}`}>
                <Icon size={36} stroke={1.6} className={classes.icon} />
              </div>
              <div className={classes.heroText}>
                <div className={classes.line} />
                <div className={`${classes.line} ${classes.short}`} />
                <div className={classes.cta}>{label}</div>
              </div>
            </div>
            {layout === 'grid' ? (
              <div className={classes.cards}>
                {chips.map((chip, i) => (
                  <div
                    key={chip}
                    className={`${classes.miniCard} ${i === 1 ? classes.peach : classes.mint}`}
                  >
                    {chip}
                  </div>
                ))}
              </div>
            ) : (
              <div className={classes.chipsRow}>
                {chips.map((chip) => (
                  <div key={chip} className={classes.chip}>
                    {chip}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
