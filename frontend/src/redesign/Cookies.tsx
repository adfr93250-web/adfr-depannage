import { useEffect, useState } from "react";
import { useLang } from "@/lib/urgence";

/**
 * Consentement aux cookies (règles CNIL + mode consentement de Google).
 * index.html déclare tout refusé par défaut. Un petit bandeau s'affiche tant que le visiteur n'a pas choisi ;
 * il ne bloque rien (les boutons d'appel restent utilisables) et ne couvre pas le premier écran.
 * « Accepter » autorise Google Ads et Analytics ; « Refuser » laisse tout refusé.
 * Le lien « Gérer les cookies » du pied de page rouvre le bandeau ; le choix est gardé sur l'appareil.
 */
const GA_ID = "G-CYNG867555";
const KEY = "adfr_cookies";
const OPEN_EVENT = "adfr:cookies";
type Choice = "yes" | "no" | null;

function readChoice(): Choice {
    try {
        const v = window.localStorage.getItem(KEY);
        return v === "yes" || v === "no" ? v : null;
    } catch {
        return null;
    }
}

function saveChoice(choice: "yes" | "no") {
    try {
        window.localStorage.setItem(KEY, choice);
    } catch {
        // stockage indisponible : le choix vaut pour cette visite seulement
    }
}

const flags = () => window as unknown as Record<string, unknown>;

const CONSENT_KEYS = ["ad_storage", "ad_user_data", "ad_personalization", "analytics_storage"] as const;
function updateConsent(value: "granted" | "denied") {
    if (typeof window.gtag !== "function") return;
    window.gtag("consent", "update", Object.fromEntries(CONSENT_KEYS.map((k) => [k, value])));
}

let started = false;
function startAnalytics() {
    updateConsent("granted");
    flags()[`ga-disable-${GA_ID}`] = false;
    if (started || typeof window.gtag !== "function") return;
    started = true;
    window.gtag("config", GA_ID);
}

function stopAnalytics() {
    updateConsent("denied");
    flags()[`ga-disable-${GA_ID}`] = true;
    // On retire les cookies Analytics déjà posés (_ga, _ga_XXXX)
    try {
        const host = window.location.hostname;
        const domains = ["", `; domain=${host}`, `; domain=.${host.replace(/^www\./, "")}`];
        document.cookie.split(";").forEach((c) => {
            const name = c.split("=")[0].trim();
            if (!name.startsWith("_ga")) return;
            domains.forEach((d) => {
                document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
            });
        });
    } catch {
        // rien à nettoyer
    }
}

/** Rouvre le bandeau (lien du pied de page). */
export function openCookieBanner() {
    window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CookieBanner() {
    const { t } = useLang();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const choice = readChoice();
        if (choice === "yes") startAnalytics();
        // Pas encore de choix : bandeau affiché (sauf pendant le pré-rendu, pour ne pas l'écrire dans le HTML).
        else if (choice === null && !navigator.webdriver) setOpen(true);
        const reopen = () => setOpen(true);
        window.addEventListener(OPEN_EVENT, reopen);
        return () => window.removeEventListener(OPEN_EVENT, reopen);
    }, []);

    if (!open) return null;

    const choose = (choice: "yes" | "no") => {
        saveChoice(choice);
        if (choice === "yes") startAnalytics();
        else stopAnalytics();
        setOpen(false);
    };

    const button = "rounded-full border border-adfr-chrome/40 px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/5";

    return (
        <div
            role="dialog"
            aria-label={t("Cookies", "Cookies")}
            data-testid="cookie-banner"
            className="glass fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] z-[85] flex items-center gap-3 rounded-2xl px-3 py-2.5 md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md"
        >
            <p className="flex-1 text-[11px] leading-snug text-slate-300">
                {t(
                    "Accepter les cookies de mesure Google ?",
                    "Accept Google measurement cookies?",
                )}
            </p>
            <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => choose("no")} data-testid="cookie-refuse" className={button}>
                    {t("Refuser", "Decline")}
                </button>
                <button type="button" onClick={() => choose("yes")} data-testid="cookie-accept" className={button}>
                    {t("Accepter", "Accept")}
                </button>
            </div>
        </div>
    );
}
