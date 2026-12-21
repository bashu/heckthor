<script lang="ts">
  import type { Order } from "../lib/order";
  import { STAGES, type Scenario } from "../lib/scenarios";
  import Icon from "./Icon.svelte";
  import PaymentBadge from "./PaymentBadge.svelte";

  let {
    order,
    scenario,
    matchedCount,
  }: { order: Order; scenario: Scenario; matchedCount: number } = $props();

  const totalCount = $derived(order.items.length);
  const pendingCount = $derived(totalCount - matchedCount);
  const stageLabel = $derived(STAGES.find((stage) => stage.id === scenario.stage)?.label ?? "");

  const remainderNote = $derived(
    pendingCount > 0 ? ` Позиции без цены (${pendingCount} из ${totalCount}) ещё подбираем — их стоимость сообщим отдельно.` : "",
  );

  const summary = $derived.by(() => {
    switch (scenario.id) {
      case "received":
        return "Мы получили заявку. Менеджер подберёт товары у поставщиков — цены и счёт появятся здесь после подбора.";
      case "matching":
        return `Подбираем товары у поставщиков: готово ${matchedCount} из ${totalCount} позиций. Когда предложение и счёт будут готовы, пришлём уведомление на ${order.payer.email}.`;
      case "invoiced":
        return `Предложение по ${matchedCount} из ${totalCount} позиций готово, счёт выставлен. Оплатите его — после оплаты начнём комплектацию.${remainderNote}`;
      case "verifying":
        return `Проверяем поступление оплаты. Как только платёж зачислится, начнём комплектацию.${remainderNote}`;
      case "paid":
        return `Оплата получена, комплектуем заказ. Отгрузим в сроки, указанные у каждой позиции.${remainderNote}`;
    }
  });
</script>

<header class="rounded-xl border border-border bg-card p-4 sm:p-6">
  <p class="flex items-start gap-2 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
    <Icon name="info" class="mt-0.5 size-4" />
    <span>Учебные данные: заявка, реквизиты и счёт вымышленные и не предназначены для реальных платежей.</span>
  </p>

  <h1 class="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">Заявка № {order.number}</h1>

  <dl class="mt-4 flex flex-wrap gap-x-8 gap-y-3">
    <div>
      <dt class="text-xs text-muted-foreground">Обработка</dt>
      <dd class="mt-1 font-medium">{stageLabel}</dd>
    </div>
    <div>
      <dt class="text-xs text-muted-foreground">Оплата</dt>
      <dd class="mt-1"><PaymentBadge payment={scenario.payment} /></dd>
    </div>
  </dl>

  <p class="mt-4 max-w-3xl text-pretty" role="status">{summary}</p>
</header>
