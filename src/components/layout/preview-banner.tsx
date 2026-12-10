import { Info } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function PreviewBanner() {
  const t = await getTranslations("common");
  return (
    <div className="bg-champagne-200 text-plum" role="note">
      <p className="mx-auto flex max-w-[1320px] items-center justify-center gap-2 px-5 py-2 text-center text-xs font-medium sm:text-sm">
        <Info className="size-4 shrink-0" aria-hidden="true" />
        {t("previewBanner")}
      </p>
    </div>
  );
}
