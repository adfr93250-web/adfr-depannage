/**
 * Pages d'arrivée des annonces Google Ads (ADFR).
 * Chaque page reprend mot pour mot les recherches de son groupe d'annonces : Google les juge plus
 * pertinentes (meilleur niveau de qualité = meilleure position pour un CPC plus bas).
 * Le pré-rendu lit les lignes `path: "..."` de ce fichier : garder ce format.
 */
import type { FaqItem } from "@/data/site";

export interface Landing {
    path: string;
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    h1: string;
    h1Accent: string;
    intro: string;
    points: string[];
    zonesTitle: string;
    zones: string[];
    faq: FaqItem[];
    lieu: string;
    /** Phrase sous le titre. Aucun délai chiffré : il est annoncé au téléphone. */
    promise?: string;
    /** Trois repères courts sous les boutons. */
    chips?: string[];
    /** Phrase sous la liste des zones. */
    zonesNote?: string;
    /** Étapes « comment ça se passe » propres à la page (sinon celles du site). */
    steps?: { num: string; title: string; desc: string }[];
}

export const DEFAULT_PROMISE = "Délai et prix annoncés au téléphone, 24h/24 et 7j/7.";
export const DEFAULT_CHIPS = ["Délai annoncé à l'appel", "24h/24, 7j/7", "Carte ou espèces, sur place"];

const PAY = "Le paiement se fait sur place, après l'intervention, par carte bancaire ou en espèces.";

export const LANDINGS: Landing[] = [
    {
        path: "/remorquage-voiture-paris",
        seoTitle: "Remorquage voiture Paris 24h/24, dépanneuse plateau | ADFR",
        seoDescription: "Remorquage voiture à Paris 24h/24 et 7j/7 : délai et prix annoncés au téléphone, remorquage vers le garage de votre choix. Paiement sur place.",
        eyebrow: "Remorquage voiture Paris · 24h/24",
        h1: "Remorquage voiture",
        h1Accent: "à Paris",
        intro: "Votre voiture ne démarre plus ou a eu un accident ? Appelez : on vous donne le délai et le prix, puis une dépanneuse plateau vient remorquer votre voiture vers le garage de votre choix, jour et nuit.",
        points: [
            "Remorquage vers le garage de votre choix ou votre domicile",
            "Tous les arrondissements de Paris, périphérique compris",
            "Voitures, utilitaires, motos et scooters",
            "Dépanneuse plateau : votre véhicule voyage sans risque",
        ],
        zonesTitle: "Remorquage dans tout Paris",
        zones: Array.from({ length: 20 }, (_, i) => `Paris ${i + 1}${i === 0 ? "er" : "e"}`),
        faq: [
            { q: "En combien de temps la dépanneuse arrive-t-elle à Paris ?", a: "Cela dépend de votre arrondissement et de la circulation. On vous donne l'heure d'arrivée dès l'appel." },
            { q: "Où remorquez-vous ma voiture ?", a: "Vers le garage de votre choix, votre concessionnaire ou votre domicile, à Paris ou en Île-de-France." },
            { q: "Remorquez-vous la nuit et le week-end ?", a: "Oui, 24h/24 et 7j/7, jours fériés inclus." },
            { q: "Comment se passe le paiement ?", a: PAY },
        ],
        lieu: "Paris",
    },
    {
        path: "/depannage-voiture-paris",
        seoTitle: "Dépannage voiture Paris 24h/24, dépanneur sur place | ADFR",
        seoDescription: "Dépannage voiture et dépanneuse à Paris 24h/24 : délai et prix annoncés au téléphone. Batterie, crevaison, panne ou remorquage. Paiement sur place.",
        eyebrow: "Dépannage auto Paris · 24h/24",
        h1: "Dépannage voiture",
        h1Accent: "à Paris",
        intro: "Voiture en panne à Paris ? Appelez : on vous donne le délai et le prix, puis un dépanneur part. Quand c'est possible on répare sur place, sinon on remorque votre voiture vers le garage de votre choix.",
        points: [
            "Délai et prix annoncés au téléphone, avant le départ",
            "Batterie, crevaison, panne de carburant, voiture qui ne démarre plus",
            "Remorquage si la réparation sur place n'est pas possible",
            "Jour et nuit, 7j/7, jours fériés inclus",
        ],
        zonesTitle: "Dépannage dans tout Paris",
        zones: Array.from({ length: 20 }, (_, i) => `Paris ${i + 1}${i === 0 ? "er" : "e"}`),
        faq: [
            { q: "Combien de temps pour avoir un dépanneur à Paris ?", a: "Cela dépend de votre arrondissement et de la circulation. On vous dit à l'appel quand le dépanneur arrive." },
            { q: "Pouvez-vous réparer sur place ?", a: "Oui dans la plupart des cas : batterie, crevaison, carburant. Sinon, on remorque votre voiture vers le garage de votre choix." },
            { q: "Intervenez-vous la nuit ?", a: "Oui, 24h/24 et 7j/7, jours fériés inclus." },
            { q: "Comment se passe le paiement ?", a: PAY },
        ],
        lieu: "Paris",
    },
    {
        path: "/depannage-voiture-banlieue",
        seoTitle: "Dépannage et remorquage voiture banlieue parisienne 24h/24 | ADFR",
        seoDescription: "Dépannage voiture, dépanneuse et remorquage en Seine-Saint-Denis (93), Val-de-Marne (94) et petite couronne, 24h/24. Délai et prix annoncés au téléphone.",
        eyebrow: "Dépannage voiture banlieue · 93 · 94",
        h1: "Dépannage et remorquage voiture",
        h1Accent: "en banlieue parisienne",
        intro: "Nous sommes basés à Villemomble (93) : dès votre appel, on vous annonce le délai et le prix, puis un dépanneur part vers vous. Dépannage sur place ou remorquage vers le garage de votre choix.",
        points: [
            "Dépanneuse basée en Seine-Saint-Denis, au plus près de vous",
            "Remorquage vers le garage de votre choix",
            "Batterie, crevaison, désembourbage, voiture qui ne démarre plus",
            "24h/24 et 7j/7, jours fériés inclus",
        ],
        zonesTitle: "Nos villes d'intervention",
        zones: ["Villemomble", "Montreuil", "Saint-Mandé", "Vincennes", "Bagnolet", "Rosny-sous-Bois", "Fontenay-sous-Bois", "Noisy-le-Sec", "Bondy", "Romainville", "Neuilly-Plaisance", "Le Raincy", "Gagny", "Bobigny", "Pantin", "Saint-Denis", "Aubervilliers", "Nogent-sur-Marne", "Le Perreux-sur-Marne", "Champigny-sur-Marne"],
        faq: [
            { q: "Intervenez-vous dans ma ville ?", a: "Nous intervenons dans toute la Seine-Saint-Denis (93), le Val-de-Marne (94) et la petite couronne. Appelez : on vous dit tout de suite quand on peut être là." },
            { q: "En combien de temps arrivez-vous ?", a: "Cela dépend de votre ville et de la circulation. On vous donne le délai au téléphone, avant de partir." },
            { q: "Où remorquez-vous ma voiture ?", a: "Vers le garage de votre choix, votre concessionnaire ou votre domicile." },
            { q: "Comment se passe le paiement ?", a: PAY },
        ],
        lieu: "",
    },
    {
        path: "/depanneuse-nuit",
        seoTitle: "Dépanneuse de nuit en Île-de-France, 01 85 80 00 61 | ADFR",
        seoDescription: "Voiture en panne cette nuit en Île-de-France ? ADFR vous répond, vous annonce le délai et le prix au téléphone, puis remorque votre voiture vers le garage de votre choix.",
        eyebrow: "Dépanneuse de nuit · Île-de-France",
        h1: "Dépanneuse de nuit",
        h1Accent: "en Île-de-France",
        promise: "On décroche, on vous donne le délai et le prix, puis on part.",
        chips: ["Délai annoncé à l'appel", "Toute la nuit, 7j/7, fériés compris", "Carte ou espèces, sur place"],
        intro: "Votre voiture est bloquée cette nuit ? Appelez : un dépanneur vous répond, vous demande où vous êtes et ce qui s'est passé, puis vous annonce le délai d'arrivée et le prix avant de partir. Dépannage sur place quand c'est possible, sinon remorquage sur plateau vers le garage de votre choix ou votre domicile.",
        points: [
            "Dépanneuse plateau pour voitures, utilitaires, motos et scooters",
            "Remorquage vers le garage de votre choix ou votre domicile",
            "Sur place quand c'est possible : batterie (coup de booster ou changement), pneu crevé, panne ou erreur de carburant",
            "Désembourbage et véhicule accidenté sur la route",
            "Tous assureurs, paiement sur place par carte ou en espèces",
        ],
        zonesTitle: "Où nous intervenons la nuit",
        zones: ["Paris (75)", "Seine-et-Marne (77)", "Yvelines (78)", "Essonne (91)", "Hauts-de-Seine (92)", "Seine-Saint-Denis (93)", "Val-de-Marne (94)", "Val-d'Oise (95)"],
        zonesNote: "Le délai dépend de l'endroit où vous êtes : nous vous le donnons au téléphone.",
        steps: [
            { num: "01", title: "Vous appelez", desc: "Dites-nous où vous êtes et ce qui s'est passé." },
            { num: "02", title: "Délai et prix", desc: "On vous donne le délai d'arrivée et le prix avant de partir." },
            { num: "03", title: "Prise en charge", desc: "Dépannage sur place, ou remorquage sur plateau vers le garage de votre choix. Vous payez sur place, à la fin." },
        ],
        faq: [
            { q: "Intervenez-vous vraiment en pleine nuit ?", a: "Oui, toute la nuit, 7 jours sur 7, jours fériés compris." },
            { q: "En combien de temps arrivez-vous ?", a: "Cela dépend de l'endroit où vous êtes et de l'heure. On vous donne le délai au téléphone, avant de partir." },
            { q: "Combien ça coûte ?", a: "Le prix dépend de la distance et du véhicule. Il vous est annoncé au téléphone, avant le départ du dépanneur." },
            { q: "Comment se passe le paiement ?", a: PAY },
            { q: "Que faire en attendant la dépanneuse ?", a: "Allumez vos feux de détresse, mettez votre gilet, placez le triangle si c'est sans danger et attendez derrière la glissière ou sur le trottoir." },
        ],
        lieu: "",
    },
];

export function getLanding(path: string): Landing | undefined {
    const clean = path.replace(/\/+$/, "") || "/";
    return LANDINGS.find((l) => l.path === clean);
}
