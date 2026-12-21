<script lang="ts">
  import { formatRubles } from "../lib/money";
  import type { OrderItem } from "../lib/order";

  let {
    items,
    showMatches,
    totalKopecks,
  }: { items: OrderItem[]; showMatches: boolean; totalKopecks: number } = $props();

  const pendingItems = $derived(items.filter((item) => item.status === "pending"));
  const matchedCount = $derived(items.length - pendingItems.length);
  const isPreliminary = $derived(pendingItems.length > 0);
</script>

<section aria-labelledby="total-title" class="rounded-xl border border-border bg-card p-4 sm:p-6">
  <h2 id="total-title" class="text-lg font-semibold">Итого</h2>

  {#if !showMatches}
    <p class="mt-2 text-muted-foreground">Сумма появится после подбора товаров.</p>
  {:else}
    <div class="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <span class="text-sm text-muted-foreground">
        {isPreliminary ? "Предварительно, по подобранным позициям" : "По всем позициям"}
      </span>
      <span class="text-2xl font-semibold tabular-nums">{formatRubles(totalKopecks)}</span>
    </div>

    <p class="mt-4 text-sm font-medium">Подобрано {matchedCount} из {items.length}</p>
    <div class="mt-2 flex gap-1" aria-hidden="true">
      {#each items as item (item.id)}
        <span class={["h-1.5 flex-1 rounded-full", item.status === "matched" ? "bg-accent" : "bg-border"]}></span>
      {/each}
    </div>

    {#if isPreliminary}
      <div class="mt-4 rounded-lg bg-muted p-3 text-sm">
        <p class="font-medium">Итог может измениться</p>
        <p class="mt-1 text-muted-foreground">
          В сумму не входят позиции, для которых ещё подбираем товар:
        </p>
        <ul class="mt-1 list-disc pl-5 text-muted-foreground">
          {#each pendingItems as item (item.id)}
            <li class="break-words">{item.clientName} — {item.quantity} {item.unit}</li>
          {/each}
        </ul>
        <p class="mt-1 text-muted-foreground">
          Их стоимость сообщим отдельно, после этого сумма заказа может увеличиться.
        </p>
      </div>
    {/if}
  {/if}
</section>
