<script lang="ts">
  import type { Payer } from "../lib/order";

  let { payer }: { payer: Payer } = $props();

  const fields = $derived([
    { label: "Организация", value: payer.name },
    { label: "ИНН", value: payer.inn },
    { label: "КПП", value: payer.kpp },
    { label: "Адрес", value: payer.address },
    { label: "Email", value: payer.email },
  ]);
</script>

<section aria-labelledby="payer-title" class="rounded-xl border border-border bg-card p-4 sm:p-6">
  <h2 id="payer-title" class="text-lg font-semibold">Плательщик</h2>

  <dl class="mt-3 grid gap-3 text-sm">
    {#each fields as field (field.label)}
      <div class="grid gap-x-6 sm:grid-cols-[8rem_1fr]">
        <dt class="text-muted-foreground">{field.label}</dt>
        <dd class="break-words tabular-nums">{field.value}</dd>
      </div>
    {/each}
  </dl>

  <p class="mt-4 text-xs text-muted-foreground">{payer.note}</p>
</section>
