import { REACT_FEATURES } from '../model';

import './feature-list.scss';

export const FeatureList = () => (
  <dl className="feature-list">
    {REACT_FEATURES.map(({ name, version, description, file }) => (
      <div key={name} className="feature-list__item">
        <dt className="feature-list__name">
          {name} <span className="feature-list__version">{version}</span>
        </dt>
        <dd>{description}</dd>
        <dd>
          <code className="feature-list__file">{file}</code>
        </dd>
      </div>
    ))}
  </dl>
);
