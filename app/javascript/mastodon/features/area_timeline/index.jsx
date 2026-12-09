// Fork-specific file. Modeled after upstream: app/javascript/mastodon/features/community_timeline/index.jsx
// When that file changes upstream, check whether this file needs the same update.

import PropTypes from 'prop-types';
import { PureComponent } from 'react';

import { defineMessages, FormattedMessage } from 'react-intl';

import { Helmet } from '@unhead/react/helmet';

import { connect } from 'react-redux';

import { Column } from '@/mastodon/components/column';
import { ColumnHeader, ColumnSettingsMenu } from '@/mastodon/components/column_header';
import { MultiColumnMenuItems } from '@/mastodon/components/column_header/multicolumn_settings';
import { injectIntl } from '@/mastodon/components/intl';
import { DismissableBanner } from 'mastodon/components/dismissable_banner';
import { identityContextPropShape, withIdentity } from 'mastodon/identity_context';

import { addColumn, removeColumn, moveColumn } from '../../actions/columns';
import { connectAreaStream } from '../../actions/streaming';
import { expandAreaTimeline } from '../../actions/timelines';
import AreaStatusListContainer from '../ui/containers/area_status_list_container';

import { AreaColumnSettings } from './components/area_column_settings';
import { areaTimelineMessages } from './messages';

const messages = defineMessages({
  title: { id: 'column.area', defaultMessage: 'Area timeline' },
});

const mapStateToProps = (state, { columnId, params }) => {
  const timelineState = state.getIn(['timelines', `area:${columnId}:${params.id}`]);

  return {
    hasUnread: !!timelineState && timelineState.get('unread') > 0,
  };
};

class AreaTimeline extends PureComponent {

  static propTypes = {
    identity: identityContextPropShape,
    params: PropTypes.object.isRequired,
    dispatch: PropTypes.func.isRequired,
    intl: PropTypes.object.isRequired,
    columnId: PropTypes.string,
    multiColumn: PropTypes.bool,
    hasUnread: PropTypes.bool,
  };

  handlePin = () => {
    const { columnId, dispatch } = this.props;

    if (columnId) {
      dispatch(removeColumn(columnId));
    } else {
      dispatch(addColumn('AREA', { id: this.props.params.id }));
    }
  };

  handleMove = (dir) => {
    const { columnId, dispatch } = this.props;
    dispatch(moveColumn(columnId, dir));
  };

  componentDidMount () {
    const { columnId, dispatch } = this.props;
    const { id } = this.props.params;
    const { signedIn } = this.props.identity;

    dispatch(expandAreaTimeline(columnId, id));

    if (signedIn) {
      this.disconnect = dispatch(connectAreaStream(columnId, id));
    }
  }

  componentDidUpdate (prevProps) {
    const { signedIn } = this.props.identity;

    if (prevProps.params.id !== this.props.params.id) {
      const { columnId, dispatch } = this.props;
      const { id } = this.props.params;

      if (this.disconnect) {
        this.disconnect();
        this.disconnect = null;
      }

      dispatch(expandAreaTimeline(columnId, id));

      if (signedIn) {
        this.disconnect = dispatch(connectAreaStream(columnId, id));
      }
    }
  }

  componentWillUnmount () {
    if (this.disconnect) {
      this.disconnect();
      this.disconnect = null;
    }
  }

  handleLoadMore = maxId => {
    this.props.dispatch(expandAreaTimeline(this.props.columnId, this.props.params.id, { maxId }));
  };

  render () {
    const { intl, hasUnread, columnId, multiColumn } = this.props;
    const { id } = this.props.params;
    const pinned = !!columnId;
    const title = areaTimelineMessages[id] ? intl.formatMessage(areaTimelineMessages[id]) : id;

    return (
      <Column bindToDocument={!multiColumn} label={title}>
        <ColumnHeader
          title={title}
          withUnreadMarker={hasUnread}
          extraButtons={
            <ColumnSettingsMenu labelPrefix={title}>
              <AreaColumnSettings columnId={columnId} areaId={id} />
              {multiColumn && (
                <MultiColumnMenuItems
                  withDivider
                  pinned={pinned}
                  onPin={this.handlePin}
                  onMove={this.handleMove}
                />
              )}
            </ColumnSettingsMenu>
          }
        />

        <AreaStatusListContainer
          prepend={<DismissableBanner id='area_timeline'><FormattedMessage id='dismissable_banner.area_timeline' defaultMessage='These are the most recent public posts from people whose accounts are hosted by instances in a specified area.' /></DismissableBanner>}
          alwaysPrepend
          trackScroll={!pinned}
          scrollKey={`area_timeline-${columnId}`}
          timelineId={`area:${columnId}:${id}`}
          settingTimelineId='area'
          onLoadMore={this.handleLoadMore}
          emptyMessage={<FormattedMessage id='empty_column.area' defaultMessage='The area is empty. Write something publicly to get the ball rolling!' />}
          bindToDocument={!multiColumn}
        />

        <Helmet>
          <title>{intl.formatMessage(messages.title)}</title>
          <meta name='robots' content='noindex' />
        </Helmet>
      </Column>
    );
  }

}

export default withIdentity(connect(mapStateToProps)(injectIntl(AreaTimeline)));
