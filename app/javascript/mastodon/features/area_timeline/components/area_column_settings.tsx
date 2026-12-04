// Fork-specific file. Modeled after upstream: app/javascript/mastodon/features/public_timeline/components/feed_column_settings.tsx
// When that file changes upstream, check whether this file needs the same update.
import { useCallback } from 'react';

import { FormattedMessage, useIntl } from 'react-intl';

import { useHistory } from 'react-router-dom';

import { changeColumnParams } from '@/mastodon/actions/columns';
import { changeSetting } from '@/mastodon/actions/settings';
import { MenuItemGroup, MenuItemRadio } from '@/mastodon/components/menu';
import type { MenuItemRadioChangeHandler } from '@/mastodon/components/menu/items';
import { useAppDispatch } from '@/mastodon/store';

import areaTimelines from '../../../../area-timelines.json';
import { areaSettingMessages } from '../messages';

// Area timeline slugs ordered by their `timeline_id`.
export const areaTimelineIds = Object.entries(areaTimelines)
  .sort(([, a], [, b]) => a.timeline_id - b.timeline_id)
  .map(([slug]) => slug);

export const AreaColumnSettings: React.FC<{
  columnId: string | undefined;
  areaId: string;
}> = ({ columnId, areaId }) => {
  const intl = useIntl();
  const dispatch = useAppDispatch();
  const history = useHistory();

  const onChange = useCallback<MenuItemRadioChangeHandler>(
    ({ value }) => {
      if (columnId) {
        // Pinned column: the area is stored in the column params.
        dispatch(changeColumnParams(columnId, ['id'], value));
      } else {
        // Routed column: remember the area for /areas and navigate to it.
        dispatch(changeSetting(['area', 'area', 'body'], value));
        history.push(`/areas/${value}`);
      }
    },
    [columnId, dispatch, history],
  );

  return (
    <MenuItemGroup
      label={
        <FormattedMessage
          id='area.column_settings.basic'
          defaultMessage='Basic'
        />
      }
    >
      {areaTimelineIds.map((id) => (
        <MenuItemRadio
          key={id}
          value={id}
          checked={id === areaId}
          onChange={onChange}
        >
          {areaSettingMessages[id]
            ? intl.formatMessage(areaSettingMessages[id])
            : id}
        </MenuItemRadio>
      ))}
    </MenuItemGroup>
  );
};
