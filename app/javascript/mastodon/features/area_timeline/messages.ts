// Fork-specific file. Area timeline labels, keyed by the slugs in app/javascript/area-timelines.json.
// Messages are declared statically so `yarn i18n:extract` can pick them up;
// add an entry here whenever a new area timeline is added to area-timelines.json.
import { defineMessages } from 'react-intl';
import type { MessageDescriptor } from 'react-intl';

export const areaSettingMessages: Record<string, MessageDescriptor> =
  defineMessages({
    hyogo: { id: 'column.area.setting.hyogo', defaultMessage: 'hyogo' },
    kansai: { id: 'column.area.setting.kansai', defaultMessage: 'kansai' },
    bestfriends: {
      id: 'column.area.setting.bestfriends',
      defaultMessage: 'best-friends.chat',
    },
    mstdnjp: { id: 'column.area.setting.mstdnjp', defaultMessage: 'mstdn.jp' },
    pawoo: { id: 'column.area.setting.pawoo', defaultMessage: 'pawoo.net' },
  });

export const areaTimelineMessages: Record<string, MessageDescriptor> =
  defineMessages({
    hyogo: {
      id: 'column.area.timeline.hyogo',
      defaultMessage: 'hyogo timeline',
    },
    kansai: {
      id: 'column.area.timeline.kansai',
      defaultMessage: 'kansai timeline',
    },
    bestfriends: {
      id: 'column.area.timeline.bestfriends',
      defaultMessage: 'best-friends.chat timeline',
    },
    mstdnjp: {
      id: 'column.area.timeline.mstdnjp',
      defaultMessage: 'mstdn.jp timeline',
    },
    pawoo: {
      id: 'column.area.timeline.pawoo',
      defaultMessage: 'pawoo.net timeline',
    },
  });
