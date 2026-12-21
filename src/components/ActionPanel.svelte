<script lang="ts">
  import { formatRubles } from "../lib/money";
  import type { Invoice } from "../lib/order";
  import { isActionRequired, isInvoiceIssued, type Scenario } from "../lib/scenarios";
  import Icon from "./Icon.svelte";

  let {
    scenario,
    invoice,
    invoicedKopecks,
    matchedCount,
    totalCount,
  }: {
    scenario: Scenario;
    invoice: Invoice;
    invoicedKopecks: number;
    matchedCount: number;
    totalCount: number;
  } = $props();

  // The invoice lives in public/, so its URL must follow the site base path (GitHub Pages sub-path).
  const invoiceHref = $derived(`${import.meta.env.BASE_URL}${invoice.url.replace(/^\/+/, "")}`);
  const actionRequired = $derived(isActionRequired(scenario));
  const invoiceIssued = $derived(isInvoiceIssued(scenario));
  const isPartial = $derived(matchedCount < totalCount);
</script>

{#snippet downloadLink(primary: boolean)}
  <a
    href={invoiceHref}
    download={invoice.filename}
    class={["w-full text-center", primary ? "button-primary" : "button-secondary"]}
  >
    <Icon name="download" />
    Скачать счёт {invoice.number} (PDF)
  </a>
{/snippet}

{#snippet invoiceScope()}
  <p class="text-sm text-muted-foreground">
    Счёт на {formatRubles(invoicedKopecks)} выставлен
    {#if isPartial}
      только на подобранные позиции ({matchedCount} из {totalCount}). Остальные оценим и выставим отдельно.
    {:else}
      на все позиции заявки.
    {/if}
    {invoice.note}
  </p>
{/snippet}

<section
  aria-labelledby="action-title"
  class="card h-full border-t-[3px] border-t-accent shadow-[0_10px_30px_#20274905] sm:p-[26px]"
>
  <p class="eyebrow">Действие</p>
  {#if actionRequired}
    <h2 id="action-title" class="card-title">Нужно оплатить счёт</h2>
    <p class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-3 py-1 text-sm font-semibold text-warning">
      <Icon name="alert" class="size-4" />
      Требуется ваше действие
    </p>
    <p class="mt-4 text-[15px] text-foreground">Скачайте счёт и оплатите его по реквизитам в документе. После поступления оплаты начнём комплектацию и отгрузку.</p>
    <div class="mt-5">{@render downloadLink(true)}</div>
    <div class="mt-4">{@render invoiceScope()}</div>
  {:else}
    <h2 id="action-title" class="card-title">Сейчас от вас ничего не требуется</h2>
    <p class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-sm font-semibold text-success">
      <Icon name="check" class="size-4" />
      Действий не нужно
    </p>
    {#if !invoiceIssued}
      <p class="mt-4 text-[15px] text-muted-foreground">
        Счёт появится здесь, когда будет готово предложение. Мы сообщим об этом по электронной почте.
      </p>
    {:else}
      <p class="mt-4 text-[15px] text-muted-foreground">
        {scenario.payment === "verifying"
          ? "Проверяем поступление оплаты — обычно это не требует ваших действий."
          : "Оплата получена. Счёт остаётся доступен для скачивания."}
      </p>
      <div class="mt-5">{@render downloadLink(false)}</div>
      <div class="mt-4">{@render invoiceScope()}</div>
    {/if}
  {/if}
</section>
