import { useSyncExternalStore } from "react";
import { SITE } from "@/data/site";

/**
 * Numéro affiché sur le site.
 * Pour un visiteur venu d'une annonce Google, Google fournit un « numéro de transfert » qui sonne sur la ligne
 * ADFR et lui permet de compter l'appel. Tous les boutons lisent ce numéro ici, pour que le numéro affiché et le
 * numéro composé soient toujours les mêmes, y compris après un changement de page.
 * Sans annonce, sans accord cookies ou pendant le pré-rendu, c'est le numéro habituel.
 */
export type Phone = { display: string; href: string };

const DEFAULT: Phone = { display: SITE.phoneDisplay, href: SITE.phoneHref };
let current: Phone = DEFAULT;
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
    listeners.add(cb);
    return () => {
        listeners.delete(cb);
    };
}

export function usePhone(): Phone {
    return useSyncExternalStore(subscribe, () => current, () => DEFAULT);
}

function setPhone(formatted: string, mobile: string) {
    const digits = (mobile || formatted || "").replace(/[^\d+]/g, "");
    if (!formatted || !digits) return;
    if (current.display === formatted && current.href === `tel:${digits}`) return;
    current = { display: formatted, href: `tel:${digits}` };
    listeners.forEach((f) => f());
}

/** Demande à Google le numéro de transfert. Appelé à chaque changement de page. */
export function requestForwardingNumber() {
    try {
        const raw = process.env.REACT_APP_GOOGLE_ADS_PHONE_CONVERSION;
        if (!raw || typeof window.gtag !== "function" || navigator.webdriver) return;
        window.gtag("config", raw.includes("/") ? raw : `AW-18543287149/${raw}`, {
            phone_conversion_number: SITE.phoneDisplay,
            phone_conversion_callback: setPhone,
            send_page_view: false,
        });
    } catch {
        // le suivi ne doit jamais bloquer un appel
    }
}
