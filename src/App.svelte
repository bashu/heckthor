<script lang="ts">
  import ActionPanel from "./components/ActionPanel.svelte";
  import DemoSwitcher from "./components/DemoSwitcher.svelte";
  import ItemList from "./components/ItemList.svelte";
  import OrderHeader from "./components/OrderHeader.svelte";
  import PayerCard from "./components/PayerCard.svelte";
  import SiteFooter from "./components/SiteFooter.svelte";
  import SiteHeader from "./components/SiteHeader.svelte";
  import StatusTrack from "./components/StatusTrack.svelte";
  import TotalPanel from "./components/TotalPanel.svelte";
  import { order, selectMatchedItems, sumMatchedKopecks } from "./lib/order";
  import { SCENARIO_QUERY_KEY, resolveScenario, type Scenario } from "./lib/scenarios";

  let scenario: Scenario = $state(resolveScenario(window.location.search));

  const matchedCount = selectMatchedItems(order.items).length;
  const totalKopecks = sumMatchedKopecks(order.items);

  // replaceState keeps the chosen scenario in a shareable URL without adding history entries.
  function selectScenario(next: Scenario): void {
    scenario = next;

    const url = new URL(window.location.href);
    url.searchParams.set(SCENARIO_QUERY_KEY, next.id);
    window.history.replaceState(null, "", url);
  }
</script>

<DemoSwitcher current={scenario} onselect={selectScenario} />

<SiteHeader />

<main class="page-container grid gap-5 pt-2 pb-10 sm:gap-[25px] sm:pt-4 sm:pb-[68px]">
  <OrderHeader {order} {scenario} matchedCount={scenario.showMatches ? matchedCount : 0} />

  <div class="grid gap-5 sm:gap-[25px] lg:grid-cols-[minmax(0,1fr)_390px]">
    <div class="lg:col-start-2 lg:row-start-1">
      <ActionPanel
        {scenario}
        invoice={order.invoice}
        invoicedKopecks={totalKopecks}
        {matchedCount}
        totalCount={order.items.length}
      />
    </div>
    <div class="lg:col-start-1 lg:row-start-1">
      <StatusTrack current={scenario.stage} />
    </div>
  </div>

  <ItemList items={order.items} showMatches={scenario.showMatches} {matchedCount} />

  <div class="grid gap-5 sm:gap-[25px] lg:grid-cols-[minmax(0,1fr)_390px]">
    <div class="lg:col-start-2 lg:row-start-1">
      <TotalPanel items={order.items} showMatches={scenario.showMatches} {totalKopecks} />
    </div>
    <div class="lg:col-start-1 lg:row-start-1">
      <PayerCard payer={order.payer} />
    </div>
  </div>
</main>

<SiteFooter />
