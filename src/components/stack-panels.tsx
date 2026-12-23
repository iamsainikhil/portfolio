import {
  CodeXml,
  Database,
  FlaskConical,
  MonitorSmartphone,
  Server,
} from "lucide-react";
import { MotionReveal } from "@/components/motion-reveal";
import { ScrollRail } from "@/components/scroll-rail";
import {
  STACK_GROUPS,
  TECH_LOGO_SLUGS,
  simpleIconSrc,
} from "@/lib/content";

const STACK_ICONS = [MonitorSmartphone, Server, Database, FlaskConical];
/** Syntax accent per stack panel, light-editor friendly on paper. */
const STACK_CODE_ACCENTS = [
  "text-terracotta",
  "text-clay",
  "text-moss",
  "text-gold",
];
/** Short editor-tab filenames (full titles overflow the title bar). */
const STACK_FILE_NAMES = [
  "frontend.json",
  "backend.json",
  "data-devops.json",
  "quality-ai.json",
];

/**
 * The working stack as nested stack.json editor panels (see
 * STACK_GROUPS in content.ts). Shared by the Resume skills section.
 */
export function StackPanels() {
  return (
    <MotionReveal>
      <ScrollRail
        label="Skills"
        className="items-start md:mx-0 md:grid md:items-stretch md:snap-none md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4"
      >
        {STACK_GROUPS.map((group, index) => {
          const Icon = STACK_ICONS[index % STACK_ICONS.length];
          const accent =
            STACK_CODE_ACCENTS[index % STACK_CODE_ACCENTS.length];
          const fileName =
            STACK_FILE_NAMES[index % STACK_FILE_NAMES.length];
          return (
            <div
              key={group.title}
              className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink"
            >
            {/* stack.json editor panel: all four files share the
                same title-bar and code-line structure, so content
                aligns across cards by construction. */}
            <div className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-sage-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h3 className="sr-only">{group.title}</h3>
              <div className="flex items-center gap-2 border-b border-ink/10 bg-cream px-5 py-3">
                <span
                  className="h-2.5 w-2.5 rounded-full bg-terracotta"
                  aria-hidden="true"
                />
                <span
                  className="h-2.5 w-2.5 rounded-full bg-gold"
                  aria-hidden="true"
                />
                <span
                  className="h-2.5 w-2.5 rounded-full bg-sage"
                  aria-hidden="true"
                />
                <span className="ml-2 font-mono text-[11px] font-medium whitespace-nowrap tracking-wide text-ink/60">
                  {fileName}
                </span>
                <Icon
                  className="ml-auto size-4 text-ink/45"
                  aria-hidden="true"
                />
              </div>
              <div className="flex-1 p-4 font-mono text-[10.5px] leading-5 md:p-5 md:leading-6">
                <div className="text-ink/35">{"{"}</div>
                <div className="pl-4">
                  <span className="text-ink/35">{"\""}</span>
                  <span className={accent}>{group.title}</span>
                  <span className="text-ink/35">{"\": {"}</span>
                </div>
                {group.sections.map((section, sectionIndex) => (
                  <div key={section.label}>
                    <div className="pl-6 md:pl-8">
                      <span className="text-ink/35">{"\""}</span>
                      <span className="text-ink/70">{section.label}</span>
                      <span className="text-ink/35">{"\": ["}</span>
                    </div>
                    <ul className="grid grid-cols-2 gap-x-3 pl-6 md:block md:pl-10">
                      {section.items.map((item, itemIndex) => {
                        const slug = TECH_LOGO_SLUGS[item];
                        return (
                          <li
                            key={item}
                            className="group/item flex items-center gap-2.5 transition duration-300 hover:translate-x-1"
                          >
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center transition-transform duration-300 group-hover/item:scale-110">
                              {slug ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={simpleIconSrc(slug)}
                                  alt=""
                                  width={16}
                                  height={16}
                                  loading="lazy"
                                  className="h-4 w-4 object-contain dark:brightness-0 dark:invert"
                                />
                              ) : (
                                <CodeXml
                                  className="size-3.5 text-terracotta"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <span>
                              <span className="text-ink/35">{"\""}</span>
                              <span className="text-ink/85">{item}</span>
                              <span className="text-ink/35">
                                {"\""}
                                {itemIndex < section.items.length - 1
                                  ? ","
                                  : ""}
                              </span>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="pl-6 text-ink/35 md:pl-8">
                      ]
                      {sectionIndex < group.sections.length - 1 ? "," : ""}
                    </div>
                  </div>
                ))}
                <div className="pl-4 text-ink/35">{"}"}</div>
                <div className="text-ink/35">{"}"}</div>
              </div>
            </div>
            </div>
          );
        })}
      </ScrollRail>
    </MotionReveal>
  );
}
