<script lang="ts">
  import { SCENARIOS, type Scenario } from "../lib/scenarios";

  let { current, onselect }: { current: Scenario; onselect: (scenario: Scenario) => void } = $props();
</script>

<section aria-labelledby="demo-title" class="border-b-2 border-dashed border-accent-border bg-note">
  <div class="page-container py-3">
    <fieldset>
      <legend id="demo-title" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <span class="eyebrow">Демо</span>
        <span class="text-note-foreground">Состояние заявки для демонстрации — покупатель этот переключатель не видит.</span>
      </legend>
      <div class="mt-2 flex flex-wrap gap-2">
        {#each SCENARIOS as scenario (scenario.id)}
          <label
            class={[
              "inline-flex min-h-11 cursor-pointer items-center rounded-[10px] border px-3.5 text-sm font-semibold transition-colors",
              "has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent",
              scenario.id === current.id
                ? "border-accent bg-accent text-on-accent"
                : "border-accent-border bg-card text-accent-strong hover:bg-accent-soft",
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
