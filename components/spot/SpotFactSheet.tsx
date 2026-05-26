// components/spot/SpotFactSheet.tsx
// Machine-readable fact sheet for each spot.
// Uses semantic dl/dt/dd so AI agents can extract structured facts
// without needing to parse prose.
// Also renders microdata attributes for Schema.org compatibility.

import { WIFI_LABELS, POWER_LABELS, NOISE_LABELS, SPOT_TYPE_LABELS, formatCostLabel } from '@/lib/utils/format';
import type { Spot } from '@/types/spot';

interface SpotFactSheetProps {
  spot: Spot;
}

export function SpotFactSheet({ spot }: SpotFactSheetProps) {
  const {
    workEnvironment: env,
    cost,
    amenities,
    work_score,
    best_time,
    isVerified,
    type,
  } = spot;

  return (
    <section
      className="fact-sheet"
      aria-label={`Work environment details for ${spot.name}`}
    >
      <h2 className="fact-sheet__title">Work Environment</h2>

      <dl className="fact-sheet__grid">
        <div className="fact-sheet__row">
          <dt>Type</dt>
          <dd>{SPOT_TYPE_LABELS[type]}</dd>
        </div>

        <div className="fact-sheet__row">
          <dt>WiFi Quality</dt>
          <dd>
            <span
              className={`fact-badge fact-badge--wifi-${env.wifi_quality}`}
            >
              {WIFI_LABELS[env.wifi_quality]}
            </span>
          </dd>
        </div>

        <div className="fact-sheet__row">
          <dt>Power Reliability</dt>
          <dd>
            <span className={`fact-badge fact-badge--power-${env.power_reliability}`}>
              {POWER_LABELS[env.power_reliability]}
            </span>
          </dd>
        </div>

        <div className="fact-sheet__row">
          <dt>Noise Level</dt>
          <dd>
            <span className={`fact-badge fact-badge--noise-${env.noise_level}`}>
              {NOISE_LABELS[env.noise_level]}
            </span>
          </dd>
        </div>

        <div className="fact-sheet__row">
          <dt>Best Time to Work</dt>
          <dd>{best_time}</dd>
        </div>

        <div className="fact-sheet__row">
          <dt>Cost</dt>
          <dd>{formatCostLabel(cost)}</dd>
        </div>

        <div className="fact-sheet__row">
          <dt>Work Score</dt>
          <dd>
            <span
              className="fact-sheet__score"
              aria-label={`Work score: ${work_score} out of 100`}
            >
              {work_score}
              <span className="fact-sheet__score-max">/100</span>
            </span>
          </dd>
        </div>

        <div className="fact-sheet__row">
          <dt>Amenities</dt>
          <dd>
            <ul className="fact-sheet__amenities">
              {amenities.air_conditioning && <li>Air conditioning</li>}
              {amenities.parking && <li>Parking available</li>}
              {amenities.security && <li>On-site security</li>}
              {amenities.food_available && <li>Food available</li>}
              {amenities.outdoor_seating && <li>Outdoor seating</li>}
              {amenities.coffee_quality && (
                <li>Coffee quality: {amenities.coffee_quality}</li>
              )}
              {!Object.values(amenities).some(Boolean) && (
                <li>No specific amenities listed</li>
              )}
            </ul>
          </dd>
        </div>

        <div className="fact-sheet__row">
          <dt>Verified</dt>
          <dd>
            {isVerified
              ? 'Verified by the Workfrom team'
              : 'Community-reported (not yet verified)'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
