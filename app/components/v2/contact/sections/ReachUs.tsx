import ArrowButton from "@/app/components/v2/common/ArrowButton";

type Office = {
  name: string;
  label: string;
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
    className="flex flex-col bg-black px-[clamp(24px,calc(55*100vw/1920),55px)] pt-[clamp(32px,calc(55*100vw/1920),55px)] pb-[clamp(32px,calc(50*100vw/1920),50px)]"
  >
    <h2 className="text-subtitle-2 text-white">{form.title}</h2>
    <div className="mt-[clamp(24px,calc(40*100vw/1920),40px)] flex flex-col gap-[clamp(32px,calc(48*100vw/1920),48px)]">
      {form.fields.map(field =>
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
    <ArrowButton label={form.submitLabel} className="mt-[clamp(36px,calc(60*100vw/1920),60px)] !w-[132px]" />
  </form>
);

// Figma @1920: 120px top / 163px bottom. Title 55/70 -> 30px -> copy 18/25.7 #555 (480px) -> 50px ->
// [two 391px office columns, 57px gap] 65px [610px black form]. Office: name 25/34 medium, label + address 18/30 (-0.01em),
// contacts 18/30 black (4px apart); 88px -> 371px grayscale map, aligned to the bottom of the form.
export default function ReachUs({ title, description, offices, form }: ReachUsProps) {
  return (
    <section className="bg-white pt-[var(--section-space)] pb-[clamp(70px,calc(163*100vw/1920),163px)]">
      <div className="container">
        <h2 className="heroTitle !tracking-normal text-black">{title}</h2>
        <p className="text-description mt-[clamp(18px,calc(30*100vw/1920),30px)] max-w-[480px] text-[#555] !mb-0">
          {description}
        </p>

        <div className="mt-[clamp(32px,calc(50*100vw/1920),50px)] grid gap-[40px] xl:grid-cols-[845fr_610fr] xl:gap-[65px]">
          <div className="grid gap-[40px] md:grid-cols-2 md:gap-[clamp(28px,calc(57*100vw/1920),57px)] xl:pl-[5px]">
            {offices.map(office => (
              <article key={office.name} className="flex flex-col">
                <h3 className="text-subtitle font-medium !leading-[34px] text-black">{office.name}</h3>
                <div className="text-description !leading-[30px] !tracking-[-0.01em]">
                  <p className="font-medium text-[#555] !mb-0">{office.label}</p>
                  <address className="min-h-[90px] font-light not-italic text-[#555]">
                    {office.address.map(line => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <div className="mt-[clamp(20px,calc(33*100vw/1920),33px)] flex flex-col gap-[4px] font-medium text-black">
                    <p className="flex flex-wrap gap-x-[20px] !mb-0">
                      <a href={`tel:${office.tel.replace(/\s/g, "")}`} className="hover:underline">
                        Tel: {office.tel}
                      </a>
                      <a href={`tel:${office.mob.replace(/\s/g, "")}`} className="hover:underline">
                        Mob: {office.mob}
                      </a>
                    </p>
                    <a href={`mailto:${office.email}`} className="w-fit hover:underline">
                      Email: {office.email}
                    </a>
                  </div>
                </div>
                <iframe
                  src={office.map}
                  title={`${office.name} ${office.label} location map`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="mt-[clamp(32px,calc(88*100vw/1920),88px)] aspect-[391/371] w-full border-0 grayscale xl:mt-auto"
                />
              </article>
            ))}
          </div>
          <BriefForm form={form} />
        </div>
      </div>
    </section>
  );
}
