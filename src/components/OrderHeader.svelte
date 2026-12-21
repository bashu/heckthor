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

<header class="card">
  <p class="eyebrow">Ваша заявка</p>
  <h1 class="mt-3 text-[clamp(32px,4vw,44px)]">Заявка № {order.number}</h1>

  <dl class="mt-6 flex flex-wrap gap-x-10 gap-y-4">
    <div class="border-l-2 border-note-border pl-[13px]">
      <dt class="text-[13px] text-muted-foreground">Обработка</dt>
      <dd class="mt-1 text-[18px] font-bold tracking-[-0.02em]">{stageLabel}</dd>
    </div>
    <div class="border-l-2 border-note-border pl-[13px]">
      <dt class="text-[13px] text-muted-foreground">Оплата</dt>
      <dd class="mt-1"><PaymentBadge payment={scenario.payment} /></dd>
    </div>
  </dl>

  <p class="mt-6 max-w-3xl text-[17px] leading-[1.55] text-pretty text-muted-foreground" role="status">{summary}</p>

  <p class="scope-note mt-6 flex items-start gap-3">
    <Icon name="info" class="mt-[3px] size-5 text-accent" />
    <span><strong class="text-note-strong">Учебные данные.</strong> Заявка, реквизиты и счёт вымышленные и не предназначены для реальных платежей.</span>
  </p>
</header>
