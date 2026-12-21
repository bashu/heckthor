<script lang="ts">
  import { STAGES, getStageState, type StageId } from "../lib/scenarios";
  import Icon from "./Icon.svelte";

  let { current }: { current: StageId } = $props();

  const STATE_TEXT = {
    done: "Пройден",
    current: "Сейчас",
    upcoming: "Впереди",
  } as const;
</script>

<section aria-labelledby="track-title" class="h-full rounded-xl border border-border bg-card p-4 sm:p-6">
  <h2 id="track-title" class="text-lg font-semibold">Обработка заявки</h2>

  <ol class="mt-4 grid gap-3 md:grid-cols-5 md:gap-3">
    {#each STAGES as stage, index (stage.id)}
      {const stageState = $derived(getStageState(stage.id, current))}
      <li
        class="flex items-center gap-3 md:flex-col md:items-start md:gap-2"
        aria-current={stageState === "current" ? "step" : undefined}
      >
        <span
          class={[
            "flex size-8 items-center justify-center rounded-full border-2 text-sm font-semibold",
            stageState === "done" && "border-success bg-success text-card",
            stageState === "current" && "border-accent bg-accent-soft text-accent-strong",
            stageState === "upcoming" && "border-outline bg-card text-muted-foreground",
          ]}
        >
          {#if stageState === "done"}
            <Icon name="check" class="size-4" />
          {:else}
            {index + 1}
          {/if}
        </span>
        <span class="min-w-0">
          <span
            class={[
              "block text-sm leading-snug",
              stageState === "current" && "font-semibold",
              stageState === "upcoming" && "text-muted-foreground",
            ]}
          >
            {stage.label}
          </span>
          <span
            class={[
              "block text-xs",
              stageState === "current" ? "font-medium text-accent-strong" : "text-muted-foreground",
            ]}
          >
            {STATE_TEXT[stageState]}
          </span>
        </span>
      </li>
    {/each}
  </ol>
</section>
