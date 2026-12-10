import { Phone, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { getDoctors } from "@/lib/data/clinic";
import { ButtonLink, Container } from "@/components/ui/primitives";

/** Shows an honest empty state until the clinic supplies a verified roster. */
export function DoctorsBand() {
  const t = useTranslations("home");
  const td = useTranslations("doctors");
  if (getDoctors().length > 0) return null; // verified roster would render a carousel here
  return (
    <section aria-labelledby="doctors-title" className="py-6">
      <Container>
        <div className="flex flex-col items-start gap-5 rounded-[var(--radius-panel)] bg-blush/70 p-6 ring-1 ring-line sm:flex-row sm:items-center sm:p-8" data-reveal>
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-burgundy ring-1 ring-line">
            <UserRound className="size-7" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <p className="eyebrow">{t("doctorsEyebrow")}</p>
            <h2 id="doctors-title" className="mt-2 text-xl font-semibold text-plum">
              {td("empty")}
            </h2>
            <p className="mt-1 text-sm text-muted">{td("emptyBody")}</p>
          </div>
          <ButtonLink href="/branches" variant="secondary">
            <Phone className="size-4" aria-hidden="true" />
            {t("branchesEyebrow")}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
