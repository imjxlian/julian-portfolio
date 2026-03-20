<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import {
    getTenupData,
    type TenupData,
    type TenupMatch,
} from "../services/tenup.service";

const emit = defineEmits<{ (e: "error"): void }>();

const data = ref<TenupData | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
    try {
        data.value = await getTenupData();
    } catch (e: any) {
        error.value = e.message;
        emit("error");
    } finally {
        loading.value = false;
    }
});

const lastFiveMatches = computed(() => data.value?.matches.slice(0, 5) ?? []);

const wins = computed(() => {
    if (!data.value) return 0;
    return data.value.matches.filter((m) => m.victoireUtilisateur && !m.wo)
        .length;
});

const winRate = computed(() => {
    if (!data.value || data.value.matchesPlayed === 0) return "--";
    const played = data.value.matches.filter((m) => !m.wo).length;
    if (played === 0) return "--";
    return Math.round((wins.value / played) * 100) + "%";
});

const setWinRate = computed(() => {
    if (!data.value) return "--";
    let won = 0;
    let total = 0;
    for (const m of data.value.matches) {
        for (const s of m.sets) {
            if (s.scoreUtilisateur !== null && s.scoreAdversaire !== null) {
                total++;
                if (s.scoreUtilisateur > s.scoreAdversaire) won++;
            }
        }
    }
    if (total === 0) return "--";
    return Math.round((won / total) * 100) + "%";
});

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function opponentName(m: TenupMatch) {
    if (m.matchDouble) {
        return m.adversaires
            .map((a) =>
                a.anonyme ? "Anonyme" : `${a.prenom.split(" ")[0]} ${a.nom}`,
            )
            .join(" / ");
    }
    const a = m.adversaires[0];
    return a?.anonyme ? "Joueur Anonyme" : `${a?.prenom} ${a?.nom}`;
}

function opponentRank(m: TenupMatch) {
    if (m.matchDouble)
        return m.adversaires.map((a) => a.classementLibelle).join(" · ");
    return m.adversaires[0]?.classementLibelle ?? "";
}

function formatScore(m: TenupMatch) {
    if (m.wo) return null;
    return m.sets
        .filter((s) => s.scoreUtilisateur !== null || s.scoreTieBreak !== null)
        .map((s) => {
            if (
                !m.victoireUtilisateur &&
                s.scoreUtilisateur !== null &&
                s.scoreAdversaire !== null
            ) {
                return {
                    ...s,
                    scoreUtilisateur: s.scoreAdversaire,
                    scoreAdversaire: s.scoreUtilisateur,
                };
            }
            return s;
        });
}

function setColor(s: {
    scoreUtilisateur: number | null;
    scoreAdversaire: number | null;
    scoreTieBreak: number | null;
}) {
    if (s.scoreUtilisateur === null || s.scoreAdversaire === null)
        return "text-neutral-400";
    return s.scoreUtilisateur > s.scoreAdversaire
        ? "text-green-600"
        : "text-red-500";
}
</script>

<template>
    <div
        v-if="loading"
        class="flex items-center gap-2 text-sm text-neutral-400 py-2"
    >
        <span
            class="inline-block w-3 h-3 rounded-full border-2 border-neutral-300 border-t-neutral-600 animate-spin"
        />
        Loading...
    </div>

    <div v-else-if="data" class="flex flex-col gap-4">
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div
                class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col justify-center gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
            >
                <p class="text-xl font-bold">{{ data.bestRanking }}</p>
                <p class="text-sm text-neutral-500 text-center">Best ranking</p>
            </div>
            <div
                class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col justify-center gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
            >
                <p class="text-xl font-bold">{{ data.currentRanking }}</p>
                <p class="text-sm text-neutral-500 text-center">
                    Current ranking
                </p>
            </div>
            <div
                class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col justify-center gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
            >
                <p class="text-xl font-bold">{{ data.matchesPlayed }}</p>
                <p class="text-sm text-neutral-500 text-center">
                    Matches played
                </p>
            </div>
            <div
                class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col justify-center gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
            >
                <p class="text-xl font-bold">{{ wins }}</p>
                <p class="text-sm text-neutral-500 text-center">Wins</p>
            </div>
            <div
                class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col justify-center gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
            >
                <p class="text-xl font-bold">{{ winRate }}</p>
                <p class="text-sm text-neutral-500 text-center">Win rate</p>
            </div>
            <div
                class="rounded-lg bg-card text-card-foreground border border-card-border shadow-sm flex flex-col justify-center gap-1 py-2 bg-white p-4 items-center prose text-pretty font-sans dark:prose-invert"
            >
                <p class="text-xl font-bold">{{ setWinRate }}</p>
                <p class="text-sm text-neutral-500 text-center">Set win rate</p>
            </div>
        </div>

        <div class="flex flex-col divide-y divide-neutral-100">
            <div
                v-for="(m, i) in lastFiveMatches"
                :key="i"
                class="flex items-start gap-3 py-2.5"
            >
                <span
                    class="mt-0.5 shrink-0 text-[10px] font-semibold w-8 text-center py-0.5 rounded"
                    :class="
                        m.wo
                            ? 'bg-amber-50 text-amber-600'
                            : m.victoireUtilisateur
                              ? 'bg-green-50 text-green-700'
                              : 'bg-red-50 text-red-600'
                    "
                >
                    {{ m.wo ? "W.O." : m.victoireUtilisateur ? "V" : "D" }}
                </span>

                <div class="flex-1 min-w-0">
                    <div class="flex items-baseline gap-1.5">
                        <span
                            class="text-sm font-medium text-neutral-800 truncate"
                            >{{ opponentName(m) }}</span
                        >
                        <span class="text-xs text-neutral-400 shrink-0">{{
                            opponentRank(m)
                        }}</span>
                    </div>
                    <div class="text-xs text-neutral-400 mt-0.5">
                        {{ formatDate(m.date) }}
                    </div>
                </div>

                <div class="shrink-0 flex gap-1 items-center">
                    <template v-if="formatScore(m)">
                        <span
                            v-for="(s, si) in formatScore(m)"
                            :key="si"
                            class="text-xs font-mono font-medium tabular-nums"
                            :class="setColor(s)"
                        >
                            {{
                                s.scoreUtilisateur !== null
                                    ? `${s.scoreUtilisateur}–${s.scoreAdversaire}`
                                    : `(${s.scoreTieBreak})`
                            }}
                        </span>
                    </template>
                    <span v-else class="text-xs text-neutral-400">—</span>
                </div>
            </div>
        </div>
    </div>
</template>
