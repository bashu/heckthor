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

<section aria-labelledby="items-title" class="card overflow-hidden p-0 sm:p-0">
  <div class="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 px-[22px] pt-[22px] pb-4 sm:px-[30px] sm:pt-[30px] sm:pb-5">
    <div>
      <p class="eyebrow">Товары</p>
      <h2 id="items-title" class="card-title">Позиции заявки</h2>
    </div>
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
      <li class="px-[22px] py-5">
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
    <thead class="bg-background text-left text-sm text-muted-foreground">
      <tr>
        <th scope="col" class="w-16 py-3 pr-2.5 pl-[30px] font-semibold">№</th>
        <th scope="col" class="px-2.5 py-3 font-semibold">Запрос и предложенный товар</th>
        <th scope="col" class="w-24 px-2.5 py-3 text-right font-semibold whitespace-nowrap">Кол-во</th>
        <th scope="col" class="w-28 px-2.5 py-3 text-right font-semibold whitespace-nowrap">Цена</th>
        <th scope="col" class="w-32 px-2.5 py-3 text-right font-semibold whitespace-nowrap">Сумма</th>
        <th scope="col" class="w-48 py-3 pr-[30px] pl-2.5 font-semibold">Отгрузка</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border">
      {#each items as item (item.id)}
        {const offer = $derived(selectOffer(item))}
        <tr class="align-top">
          <td class="py-4 pr-2.5 pl-[30px] text-muted-foreground tabular-nums">{item.id}</td>
          <td class="px-2.5 py-4">{@render names(item, offer)}</td>
          <td class="px-2.5 py-4 text-right whitespace-nowrap tabular-nums">{item.quantity} {item.unit}</td>
          {#if offer}
            <td class="px-2.5 py-4 text-right whitespace-nowrap tabular-nums">{formatRubles(offer.unitPriceKopecks)}</td>
            <td class="px-2.5 py-4 text-right font-semibold whitespace-nowrap tabular-nums">
              {formatRubles(offer.lineTotalKopecks)}
            </td>
            <td class="py-4 pr-[30px] pl-2.5">{offer.shippingEta ?? "Срок уточняется"}</td>
          {:else}
            <td class="py-4 pr-[30px] pl-2.5" colspan="3">{@render pending()}</td>
          {/if}
        </tr>
      {/each}
    </tbody>
  </table>
</section>
