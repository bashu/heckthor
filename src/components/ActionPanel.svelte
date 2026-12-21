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
    class={[
      "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-center font-medium transition-colors sm:w-auto",
      primary
        ? "bg-accent text-on-accent hover:bg-accent-strong"
        : "border border-outline bg-card text-accent-strong hover:bg-accent-soft",
    ]}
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
  class={[
    "rounded-xl border p-4 sm:p-6",
    actionRequired ? "border-warning-soft bg-warning-soft" : "border-border bg-card",
  ]}
>
  {#if actionRequired}
    <h2 id="action-title" class="flex items-center gap-2 text-lg font-semibold text-warning">
      <Icon name="alert" />
      Нужно оплатить счёт
    </h2>
    <p class="mt-2">Скачайте счёт и оплатите его по реквизитам в документе. После поступления оплаты начнём комплектацию и отгрузку.</p>
    <div class="mt-4">{@render downloadLink(true)}</div>
    <div class="mt-3">{@render invoiceScope()}</div>
  {:else}
    <h2 id="action-title" class="flex items-center gap-2 text-lg font-semibold">
      <Icon name="check" class="size-5 text-success" />
      Сейчас от вас ничего не требуется
    </h2>
    {#if !invoiceIssued}
      <p class="mt-2 text-muted-foreground">
        Счёт появится здесь, когда будет готово предложение. Мы сообщим об этом по электронной почте.
      </p>
    {:else}
      <p class="mt-2 text-muted-foreground">
        {scenario.payment === "verifying"
          ? "Проверяем поступление оплаты — обычно это не требует ваших действий."
          : "Оплата получена. Счёт остаётся доступен для скачивания."}
      </p>
      <div class="mt-4">{@render downloadLink(false)}</div>
      <div class="mt-3">{@render invoiceScope()}</div>
    {/if}
  {/if}
</section>
