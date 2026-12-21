<script lang="ts">
  import { formatRubles } from "../lib/money";
  import type { MatchedItem, OrderItem } from "../lib/order";
  import Icon from "./Icon.svelte";

  let {
    items,
    showMatches,
    matchedCount,
  }: { items: OrderItem[]; showMatches: boolean; matchedCount: number } = $props();

  // Before matching starts every line is shown as requested only, without offers or prices.
  function selectOffer(item: OrderItem): MatchedItem | null {
    return showMatches && item.status === "matched" ? item : null;
  }
</script>

{#snippet names(item: OrderItem, offer: MatchedItem | null)}
  <p class="text-xs text-muted-foreground">Ваш запрос</p>
  <p class="hyphens-auto break-words">{item.clientName}</p>
  {#if offer}
    <p class="mt-2 text-xs text-muted-foreground">Предлагаем</p>
    <p class="flex items-start gap-1.5">
      <Icon name="arrow" class="mt-0.5 size-4 text-accent" />
      <span class="min-w-0">
        <span class="hyphens-auto break-words font-medium">{offer.supplierName}</span>
        <span class="ml-1 inline-block rounded bg-muted px-1.5 text-xs whitespace-nowrap text-muted-foreground">
          арт. {offer.supplierSku}
        </span>
      </span>
    </p>
  {/if}
{/snippet}

{#snippet pending()}
  <span class="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-sm font-medium text-muted-foreground">
    <Icon name="clock" class="size-4" />
    Ожидает подбора
  </span>
  <span class="mt-1 block text-sm text-muted-foreground">
    Подбираем товар у поставщиков. Цена и срок появятся после подбора и в текущий итог не входят.
  </span>
{/snippet}

<section aria-labelledby="items-title" class="rounded-xl border border-border bg-card">
  <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 p-4 sm:px-6">
    <h2 id="items-title" class="text-lg font-semibold">Позиции заявки</h2>
    <p class="text-sm text-muted-foreground">
      {#if showMatches}
        Подобрано {matchedCount} из {items.length}
      {:else}
        {items.length} позиций ожидают подбора
      {/if}
    </p>
  </div>

  <!-- Phone: one card per line. -->
  <ul class="divide-y divide-border border-t border-border md:hidden">
    {#each items as item (item.id)}
      {const offer = $derived(selectOffer(item))}
      <li class="p-4">
        <p class="text-xs font-medium text-muted-foreground">Позиция {item.id}</p>
        <div class="mt-1">{@render names(item, offer)}</div>
        <dl class="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <div>
            <dt class="text-xs text-muted-foreground">Количество</dt>
            <dd class="tabular-nums">{item.quantity} {item.unit}</dd>
          </div>
          {#if offer}
            <div>
              <dt class="text-xs text-muted-foreground">Цена за {item.unit}</dt>
              <dd class="tabular-nums">{formatRubles(offer.unitPriceKopecks)}</dd>
            </div>
            <div>
              <dt class="text-xs text-muted-foreground">Сумма</dt>
              <dd class="font-semibold tabular-nums">{formatRubles(offer.lineTotalKopecks)}</dd>
            </div>
            <div>
              <dt class="text-xs text-muted-foreground">Отгрузка</dt>
              <dd>{offer.shippingEta ?? "Срок уточняется"}</dd>
            </div>
          {/if}
        </dl>
        {#if !offer}
          <div class="mt-3">{@render pending()}</div>
        {/if}
      </li>
    {/each}
  </ul>

  <!-- Tablet and desktop: a table with aligned numeric columns. -->
  <table class="hidden w-full border-t border-border text-sm md:table">
    <caption class="sr-only">Позиции заявки: запрос, предложенный товар, количество, цены и срок отгрузки</caption>
    <thead class="bg-muted text-left text-xs text-muted-foreground">
      <tr>
        <th scope="col" class="w-12 px-4 py-2 font-medium">№</th>
        <th scope="col" class="px-4 py-2 font-medium">Запрос и предложенный товар</th>
        <th scope="col" class="w-24 px-4 py-2 text-right font-medium whitespace-nowrap">Кол-во</th>
        <th scope="col" class="w-28 px-4 py-2 text-right font-medium whitespace-nowrap">Цена</th>
        <th scope="col" class="w-32 px-4 py-2 text-right font-medium whitespace-nowrap">Сумма</th>
        <th scope="col" class="w-44 px-4 py-2 font-medium">Отгрузка</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border">
      {#each items as item (item.id)}
        {const offer = $derived(selectOffer(item))}
        <tr class="align-top">
          <td class="px-4 py-3 text-muted-foreground tabular-nums">{item.id}</td>
          <td class="px-4 py-3">{@render names(item, offer)}</td>
          <td class="px-4 py-3 text-right whitespace-nowrap tabular-nums">{item.quantity} {item.unit}</td>
          {#if offer}
            <td class="px-4 py-3 text-right whitespace-nowrap tabular-nums">{formatRubles(offer.unitPriceKopecks)}</td>
            <td class="px-4 py-3 text-right font-semibold whitespace-nowrap tabular-nums">
              {formatRubles(offer.lineTotalKopecks)}
            </td>
            <td class="px-4 py-3">{offer.shippingEta ?? "Срок уточняется"}</td>
          {:else}
            <td class="px-4 py-3" colspan="3">{@render pending()}</td>
          {/if}
        </tr>
      {/each}
    </tbody>
  </table>
</section>
