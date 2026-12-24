import Link from "flarum/common/components/Link";
import textContrastClass from "flarum/common/helpers/textContrastClass";
import sortTags from "ext:flarum/tags/common/utils/sortTags";

export default function craftTags(tags) {
  if (tags) {
    return [
      sortTags(tags).map(function (tag) {
        return [
          <Link
            className={"dc-card-tag " + textContrastClass(tag.color())}
            style={{ backgroundColor: tag.color() }}
            href={app.route("tag", { tags: tag.slug() })}
          >
            {tag.icon() ? (
              <i
                className={"TagLabel-icon icon " + tag.icon()}
                aria-hidden="true"
              ></i>
            ) : (
              ""
            )}
            {tag.name()}
          </Link>,
        ];
      }),
    ];
  }
}
