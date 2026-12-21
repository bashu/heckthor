<script lang="ts">
  import { SCENARIOS, type Scenario } from "../lib/scenarios";

  let { current, onselect }: { current: Scenario; onselect: (scenario: Scenario) => void } = $props();
</script>

<section aria-labelledby="demo-title" class="border-b-2 border-dashed border-outline bg-muted">
  <div class="mx-auto max-w-6xl px-4 py-3 sm:px-6">
    <fieldset>
      <legend id="demo-title" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <span class="rounded bg-foreground px-2 py-0.5 text-xs font-semibold tracking-wide text-card uppercase">Демо</span>
        <span class="text-muted-foreground">Состояние заявки для демонстрации — покупатель этот переключатель не видит.</span>
      </legend>
      <div class="mt-2 flex flex-wrap gap-2">
        {#each SCENARIOS as scenario (scenario.id)}
          <label
            class={[
              "inline-flex min-h-11 cursor-pointer items-center rounded-lg border px-3 text-sm font-medium transition-colors",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent",
              scenario.id === current.id
                ? "border-foreground bg-foreground text-card"
                : "border-outline bg-card text-foreground hover:bg-accent-soft",
            ]}
          >
            <input
              type="radio"
              name="scenario"
              class="sr-only"
              value={scenario.id}
              checked={scenario.id === current.id}
              onchange={() => onselect(scenario)}
            />
            {scenario.label}
          </label>
        {/each}
      </div>
    </fieldset>
  </div>
</section>
