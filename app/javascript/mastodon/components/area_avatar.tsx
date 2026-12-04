import classNames from 'classnames';

import type { Account, AccountShapeFull } from 'mastodon/models/account';
import { getAreaEngName, getAreaShortName } from 'mastodon/utils/area';

interface Props {
  account: Account | AccountShapeFull;
  className?: string;
}

export const AreaAvatar = ({ account, className }: Props) => (
  <div className={classNames('account__avatar__area-wrapper', className)}>
    <span className={'account__avatar__area-' + getAreaEngName(account)}>
      {getAreaShortName(account)}
    </span>
  </div>
);
