import BaseItem from "./common/BaseItem";
import Dropdown from "flarum/common/components/Dropdown";
import DiscussionControls from "flarum/forum/utils/DiscussionControls";
import Link from "flarum/common/components/Link";
import DiscussionMedia from "./common/DiscussionMedia";
import DiscussionTitle from "./common/DiscussionTitle";
import DiscussionBadges from "./common/DiscussionBadges";
import DiscussionTags from "./common/DiscussionTags";
import DiscussionReplies from "./common/DiscussionReplies";
import DiscussionPreview from "./common/DiscussionPreview";

export default class CardItem extends BaseItem {
  view() {
    const discussion = this.discussion;
    const settings = this.settings;
    const jumpTo = this.getJumpTo();

    return (
      <div
        key={discussion.id()}
        data-id={discussion.id()}
        className={this.getItemClasses("dc-item dc-item--card")}
        role="article"
        aria-setsize="-1"
        aria-posinset={this.attrs.position}
      >
        {DiscussionControls.controls(discussion, this).toArray().length
          ? m(
              Dropdown,
              {
                icon: "fas fa-ellipsis-v",
                className: "DiscussionListItem-controls",
                buttonClassName:
                  "Button Button--icon Button--flat Slidable-underneath Slidable-underneath--right",
                accessibleToggleLabel: app.translator.trans(
                  "core.forum.discussion_controls.toggle_dropdown_accessible_label"
                ),
              },
              DiscussionControls.controls(discussion, this).toArray()
            )
          : ""}

        <Link
          href={app.route.discussion(discussion, jumpTo)}
          className="dc-card-link"
        >
          {/* Optional: Badges component */}
          <DiscussionBadges discussion={discussion} settings={settings} />

          {/* Media component (image + views + author & date) */}
          <DiscussionMedia discussion={discussion} settings={settings} />

          {/* Tags component */}
          <DiscussionTags discussion={discussion} />

          {/* Title component */}
          <div className="dc-card-title">
            <DiscussionTitle discussion={discussion} settings={settings} />
          </div>

          {/* Optional: Preview text */}
          <DiscussionPreview discussion={discussion} settings={settings} />

          {/* Optional: Replies component*/}
          <DiscussionReplies
            discussion={discussion}
            settings={settings}
            layout="card"
          />
        </Link>
      </div>
    );
  }
}
