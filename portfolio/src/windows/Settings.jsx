import clsx from "clsx";
import { Check } from "lucide-react";
import WindowHeader from "../components/window/WindowHeader";
import { useWindowContext } from "../components/window/WindowContext";
import { wallpapers } from "#constants";
import useSettingsStore from "#store/settings";
import { useIsDark } from "../hooks/useTheme";
import { useLocale, useT } from "../i18n";

const APPEARANCES = ["light", "dark", "auto"];
const LANGUAGES = [
  { id: "en", label: "English", sample: "Aa" },
  { id: "fa", label: "فارسی", sample: "اب" },
];
const WALLPAPER_NAMES_FA = { default: "ونتورا", nature: "طبیعت", tech: "تکنولوژی", abstract: "انتزاعی" };

const Settings = () => {
  const { appearance, wallpaper, setAppearance, setWallpaper } = useSettingsStore();
  const isDark = useIsDark();
  const { isMobile } = useWindowContext();
  const t = useT();
  const locale = useLocale();

  return (
    <>
      <WindowHeader title={t("settings.title")} />
      <div className="window-body settings @container">
        <section className="settings-group" aria-labelledby="appearance-title">
          <h3 id="appearance-title" className="settings-title">
            {t("settings.appearance")}
          </h3>
          <div className="settings-card">
            <div className="appearance-options" role="radiogroup" aria-label={t("settings.appearance")}>
              {APPEARANCES.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={appearance === id}
                  className="appearance-option"
                  onClick={() => setAppearance(id)}
                >
                  <span className={clsx("appearance-preview", `is-${id}`)} aria-hidden="true">
                    <span className="ap-bar" />
                    <span className="ap-window" />
                  </span>
                  <span className="appearance-label">{t(`settings.${id}`)}</span>
                </button>
              ))}
            </div>
            <p className="settings-hint">
              {t("settings.hint", { mode: t(isDark ? "settings.modeDark" : "settings.modeLight") })}
            </p>
          </div>
        </section>


        <section className="settings-group" aria-labelledby="wallpaper-title">
          <h3 id="wallpaper-title" className="settings-title">
            {t("settings.wallpaper")}
          </h3>
          <div className="settings-card wallpaper-grid" role="radiogroup" aria-label={t("settings.wallpaper")}>
            {wallpapers.map((wp) => (
              <button
                key={wp.id}
                type="button"
                role="radio"
                aria-checked={wallpaper === wp.id}
                className="wallpaper-option"
                onClick={() => setWallpaper(wp.id)}
              >
                <span className="wallpaper-thumb">
                  <img
                    src={wp.id === "default"
                      ? (isDark ? wp.dark : wp.light)
                      : (isDark ? wp.dark : wp.light).replace("/wallpapers/", "/wallpapers/thumbs/")}
                    alt=""
                    decoding="async"
                    width="360"
                    height="225"
                  />
                  {wallpaper === wp.id && (
                    <span className="wallpaper-check" aria-hidden="true">
                      <Check strokeWidth={3} />
                    </span>
                  )}
                </span>
                <span className="wallpaper-name">
                  {locale === "fa" ? WALLPAPER_NAMES_FA[wp.id] ?? wp.name : wp.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="settings-group" aria-labelledby="about-title">
          <h3 id="about-title" className="settings-title">
            {t("settings.about")}
          </h3>
          <dl className="settings-card settings-rows">
            <div>
              <dt>{t("settings.version")}</dt>
              <dd className="tabular-nums">2.1</dd>
            </div>
            <div>
              <dt>{t("settings.builtWith")}</dt>
              <dd>React 19 · Vite · Tailwind CSS 4 · GSAP · Zustand</dd>
            </div>
            {!isMobile && (
              <div>
                <dt>{t("settings.shortcuts")}</dt>
                <dd>{t("settings.shortcutsValue")}</dd>
              </div>
            )}
          </dl>
        </section>
      </div>
    </>
  );
};

export default Settings;
