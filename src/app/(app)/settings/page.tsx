import { serverT } from "@/lib/i18n/server-t";
import { FadeIn } from "@/components/shared/fade-in";
import { Card } from "@/components/ui/card";

export default async function SettingsPage() {
  const t = await serverT();

  return (
    <FadeIn className="max-w-xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-calm-text mb-2">
          {t("settings.pageTitle")}
        </h1>
        <p className="text-sm text-calm-muted">
          {t("settings.pageDesc")}
        </p>
      </div>

      <Card>
        <h3 className="text-sm font-medium text-calm-text mb-4">
          {t("settings.aboutTitle")}
        </h3>
        <div className="space-y-2 text-sm text-calm-muted leading-relaxed">
          <p>{t("settings.aboutDesc1")}</p>
          <p>{t("settings.aboutDesc2")}</p>
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-medium text-calm-text mb-3">
          {t("settings.boundariesTitle")}
        </h3>
        <ul className="space-y-1.5 text-xs text-calm-muted">
          {[1, 2, 3].map((n) => (
            <li key={n} className="flex items-start gap-2">
              <span className="text-calm-positive mt-0.5">&#x2713;</span>
              <span>{t(`settings.boundary${n}`)}</span>
            </li>
          ))}
          {[4, 5, 6].map((n) => (
            <li key={n} className="flex items-start gap-2">
              <span className="text-calm-negative mt-0.5">&#x2717;</span>
              <span>{t(`settings.boundary${n}`)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3 className="text-sm font-medium text-calm-text mb-3">
          {t("settings.privacyTitle")}
        </h3>
        <p className="text-xs text-calm-muted leading-relaxed">
          {t("settings.privacyDesc")}
        </p>
      </Card>
    </FadeIn>
  );
}
