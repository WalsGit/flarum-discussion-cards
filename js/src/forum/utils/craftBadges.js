import Icon from "flarum/common/components/Icon";
import Tooltip from "flarum/common/components/Tooltip";
import extractText from "flarum/common/utils/extractText";

export default function craftBadges(badges) {
  if (badges.length) {
    return [
      m(".dc-card-badges", [
        badges.map((badge) => {
          const label = extractText(badge.attrs.label);

          return [
            m(
              Tooltip,
              {
                text: label,
                position: "right",
              },
              m(
                "span.dc-card-badge.Badge.Badge--" + badge.attrs.type,
                // The tooltip sets an aria-label, which needs a role on a <span>
                { role: label ? "img" : undefined },
                [
                  Icon.component({
                    name: badge.attrs.icon,
                  }),
                ]
              )
            ),
          ];
        }),
      ]),
    ];
  }
}
