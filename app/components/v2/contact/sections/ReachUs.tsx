import ArrowButton from "@/app/components/v2/common/ArrowButton";
import Reveal, { REVEAL_STAGGER } from "@/app/components/v2/common/Reveal";
import MapEmbed from "./MapEmbed";

type Office = {
  name: string;
  label: string;
  mapTitle?: string;
  mapAddress?: string;
  mapRating?: string;
  mapReviewCount?: string;
  address: string[];
  tel: string;
  mob: string;
  email: string;
  map: string;
};

type BriefField = { name: string; label: string; type: string };

export type ReachUsProps = {
  title: string;
  description: string;
  offices: Office[];
  form: { title: string; fields: BriefField[]; submitLabel: string };
};

const fieldClass =
  "w-full border-0 border-b border-[#595959] bg-transparent pb-[11px] text-description text-white placeholder:text-[#808080] focus:border-white focus:outline-none transition-colors";

// Static for design approval: the form does not submit anywhere yet.
const BriefForm = ({ form }: { form: ReachUsProps["form"] }) => (
  <form
    aria-label={form.title}
    className="flex flex-1 flex-col bg-black p-[clamp(24px,calc(55*100vw/1920),55px)]"
  >
    <h2 className="text-subtitle-2 text-white">{form.title}</h2>
    <div className="mt-[clamp(24px,calc(40*100vw/1920),40px)] flex flex-col gap-[clamp(32px,calc(48*100vw/1920),48px)]">
      {form.fields.map((field) =>
        field.type === "textarea" ? (
          <textarea
            key={field.name}
            name={field.name}
            placeholder={field.label}
            aria-label={field.label}
            className={`${fieldClass} h-[77px] resize-none`}
          />
        ) : (
          <input
            key={field.name}
            name={field.name}
            type={field.type}
            placeholder={field.label}
            aria-label={field.label}
            className={fieldClass}
          />
        ),
      )}
    </div>
    <ArrowButton label={form.submitLabel} className="mt-[clamp(36px,calc(60*100vw/1920),60px)] !w-[132px]" gap="8px" />
  </form>
);

// Figma @1920: 120px top / 163px bottom. Title 55/70 -> 30px -> copy 18/25.7 #555 (480px) -> 50px ->
// [two 391px office columns, 57px gap] 65px [610px black form]. Office: name 25/34 medium, label + address 18/30 (-0.01em),
// contacts 18/30 black (4px apart); 88px -> 371px grayscale map, aligned to the bottom of the form.
export default function ReachUs({ title, description, offices, form }: ReachUsProps) {
  return (
    <section className="bg-white pt-[var(--section-space)] ">
      {/* pb-[clamp(70px,calc(163*100vw/1920),163px)] */}
      <div className="container">
        <Reveal>
          <h2 className="heroTitle !tracking-normal text-black">{title}</h2>
        </Reveal>
        <Reveal
          delay={REVEAL_STAGGER}
          className="mt-[clamp(18px,calc(30*100vw/1920),30px)] max-w-[480px]"
        >
          <p className="text-description text-[#555] !mb-0">{description}</p>
        </Reveal>

        <div className="mt-[clamp(32px,calc(50*100vw/1920),50px)] grid gap-[40px] xl:grid-cols-[845fr_610fr] xl:gap-[65px]">
          <div className="grid gap-[40px] md:grid-cols-2 md:gap-[clamp(28px,calc(58*100vw/1920),58px)] 2xl:max-w-full 2xl:justify-self-start pl-[5px]">
            {offices.map((office, index) => (
              <Reveal
                key={office.name}
                delay={(index + 2) * REVEAL_STAGGER}
                className="flex flex-col"
              >
                <article className="flex flex-1 flex-col">
                  <h3 className="text-subtitle font-medium !leading-[34px] text-black">
                    {office.name}
                  </h3>
                  <div className="text-description !leading-[30px] !tracking-[-0.01em]">
                    <p className="font-medium text-[#555] !mb-0">
                      {office.label}
                    </p>
                    <address className="min-h-[90px] font-light not-italic tracking-[-0.01em] text-[#555]">
                      {office.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <div className="mt-[clamp(20px,calc(30*100vw/1920),30px)] flex flex-col font-medium leading-[1.94444] text-black">
                      <p className="flex flex-wrap gap-x-[20px] !mb-0">
                        <a
                          href={`tel:${office.tel.replace(/\s/g, "")}`}
                          className="hover:underline"
                        >
                          Tel: {office.tel}
                        </a>
                        <a
                          href={`tel:${office.mob.replace(/\s/g, "")}`}
                          className="hover:underline"
                        >
                          Mob: {office.mob}
                        </a>
                      </p>
                      <a
                        href={`mailto:${office.email}`}
                        className="w-fit hover:underline"
                      >
                        Email: {office.email}
                      </a>
                    </div>
                  </div>
                  <MapEmbed
                    src={office.map}
                    title={`${office.name} ${office.label} location map`}
                    className="w-[390px] max-w-full mt-[clamp(32px,calc(84*100vw/1920),84px)] xl:mt-[84px]"
                    card={{
                      title: office.mapTitle || office.name,
                      address: office.mapAddress || office.address.join("\n"),
                      rating: office.mapRating,
                      reviewCount: office.mapReviewCount,
                      query: `${office.mapTitle?.replace(/\n/g, " ") || office.name}, ${office.address.join(" ")}`,
                    }}
                  />
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal
            delay={(offices.length + 2) * REVEAL_STAGGER}
            className="flex"
          >
            <BriefForm form={form} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
