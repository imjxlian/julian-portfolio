export interface TenupMatch {
    victoireUtilisateur: boolean;
    wo: boolean;
    matchDouble: boolean;
    date: string;
    nomHomologation: string;
    sets: {
        scoreUtilisateur: number | null;
        scoreAdversaire: number | null;
        scoreTieBreak: number | null;
    }[];
    adversaires: {
        anonyme: boolean;
        prenom: string;
        nom: string;
        classementLibelle: string;
    }[];
    partenairePrenom: string | null;
    partenaireNom: string | null;
    partenaireClassementLibelle: string | null;
}

export interface TenupStats {
    millesime: number;
    nbVictoires: number;
    nbDefaites: number;
}

export interface TenupData {
    bestRanking: string;
    currentRanking: string;
    matchesPlayed: number;
    currentForm: string[];
    club: string;
    photo: string;
    matches: TenupMatch[];
    historiqueStats: TenupStats[];
}

interface TenupApiRanking {
    libelle?: string | null;
}

interface TenupApiClassementTennis {
    dernierClassement?: TenupApiRanking | null;
    meilleurClassement?: TenupApiRanking | null;
}

interface TenupApiProfil {
    classementTennis?: TenupApiClassementTennis | null;
    club?: string | null;
    photo?: string | null;
}

interface TenupApiMatch {
    date?: string | null;
    victoireUtilisateur?: boolean | null;
    wo?: boolean | null;
    matchDouble?: boolean | null;
    nomHomologation?: string | null;
    sets?:
        | {
              scoreUtilisateur: number | null;
              scoreAdversaire: number | null;
              scoreTieBreak: number | null;
          }[]
        | null;
    adversaires?:
        | {
              anonyme: boolean;
              prenom: string;
              nom: string;
              classementLibelle: string;
          }[]
        | null;
    partenairePrenom?: string | null;
    partenaireNom?: string | null;
    partenaireClassementLibelle?: string | null;
}

interface TenupApiPalmares {
    matchs?: TenupApiMatch[] | null;
    historiqueStats?:
        | { millesime: number; nbVictoires: number; nbDefaites: number }[]
        | null;
}

interface TenupApiResponse {
    profil?: TenupApiProfil | null;
    palmares?: TenupApiPalmares | null;
}

const DEFAULT_FORM_LENGTH = 5;

function buildTenupUrl(pathname: string): string {
    const baseUrl = import.meta.env.VITE_TENUP_API_URL;
    if (!baseUrl) throw new Error("Missing VITE_TENUP_API_URL");
    return new URL(pathname, `${baseUrl.replace(/\/+$/, "")}/`).toString();
}

function normalizeRanking(value: string | null | undefined): string {
    return typeof value === "string" && value.trim() ? value.trim() : "--";
}

function normalizeTimestamp(value: string | null | undefined): number {
    if (!value) return 0;
    const timestamp = Date.parse(value);
    return Number.isNaN(timestamp) ? 0 : timestamp;
}

function normalizeMatchOutcome(match: TenupApiMatch): string {
    if (match.victoireUtilisateur === true) return "W";
    if (match.victoireUtilisateur === false) return "D";
    return "-";
}

function normalizeMatch(m: TenupApiMatch): TenupMatch {
    return {
        victoireUtilisateur: m.victoireUtilisateur ?? false,
        wo: m.wo ?? false,
        matchDouble: m.matchDouble ?? false,
        date: m.date ?? "",
        nomHomologation: m.nomHomologation ?? "",
        sets: m.sets ?? [],
        adversaires: m.adversaires ?? [],
        partenairePrenom: m.partenairePrenom ?? null,
        partenaireNom: m.partenaireNom ?? null,
        partenaireClassementLibelle: m.partenaireClassementLibelle ?? null,
    };
}

function normalizeTenupData(payload: TenupApiResponse): TenupData {
    const rawMatches = Array.isArray(payload.palmares?.matchs)
        ? payload.palmares!.matchs
        : [];

    const sortedMatches = [...rawMatches].sort(
        (a, b) => normalizeTimestamp(b.date) - normalizeTimestamp(a.date),
    );

    const currentForm = sortedMatches
        .slice(0, DEFAULT_FORM_LENGTH)
        .map(normalizeMatchOutcome)
        .filter((r) => r !== "-");

    return {
        bestRanking: normalizeRanking(
            payload.profil?.classementTennis?.meilleurClassement?.libelle,
        ),
        currentRanking: normalizeRanking(
            payload.profil?.classementTennis?.dernierClassement?.libelle,
        ),
        matchesPlayed: rawMatches.length,
        currentForm,
        club: payload.profil?.club ?? "",
        photo: payload.profil?.photo ?? "",
        matches: sortedMatches.map(normalizeMatch),
        historiqueStats: payload.palmares?.historiqueStats ?? [],
    };
}

async function readErrorMessage(response: Response): Promise<string> {
    try {
        const payload = (await response.json()) as { error?: string };
        if (typeof payload.error === "string" && payload.error.trim())
            return payload.error;
    } catch {
        return `Tenup API error (${response.status})`;
    }
    return `Tenup API error (${response.status})`;
}

export async function getTenupData(): Promise<TenupData> {
    const apiKey = import.meta.env.VITE_TENUP_API_KEY;
    if (!apiKey) throw new Error("Missing VITE_TENUP_API_KEY");

    const response = await fetch(buildTenupUrl("/data"), {
        headers: { "x-api-key": apiKey },
    });

    if (!response.ok) throw new Error(await readErrorMessage(response));

    const payload = (await response.json()) as TenupApiResponse;
    return normalizeTenupData(payload);
}
