// Fork-specific file. Modeled after upstream: app/javascript/mastodon/features/navigation_panel/hooks.tsx (usePublicFeedsLink)
import { FormattedMessage } from 'react-intl';

import { MapPinAreaIcon } from '@phosphor-icons/react';

import { usePublicFeedsLink } from './hooks';

const isAreaFeedLinkActive = (
  match: unknown,
  { pathname }: { pathname: string },
) => {
  return !!match || pathname === '/areas' || pathname.startsWith('/areas/');
};

/**
 * Link data for the area timelines entry in the navigation panel.
 * Area timelines are shown under the same conditions as the public feeds.
 */
export function useAreaFeedLink() {
  const publicFeedsLink = usePublicFeedsLink();

  if (!publicFeedsLink) {
    return null;
  }

  return {
    link: '/areas',
    icon: MapPinAreaIcon,
    isActive: isAreaFeedLinkActive,
    label: (
      <FormattedMessage id='tabs_bar.area_timeline' defaultMessage='Area' />
    ),
  };
}
