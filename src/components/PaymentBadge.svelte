<script lang="ts">
  import { PAYMENT_LABELS, type PaymentId } from "../lib/scenarios";
  import Icon from "./Icon.svelte";

  let { payment }: { payment: PaymentId } = $props();

  const APPEARANCE = {
    not_invoiced: { icon: "clock", tone: "bg-muted text-muted-foreground" },
    awaiting: { icon: "alert", tone: "bg-warning-soft text-warning" },
    verifying: { icon: "clock", tone: "bg-accent-soft text-accent-strong" },
    paid: { icon: "check", tone: "bg-success-soft text-success" },
  } as const;

  const appearance = $derived(APPEARANCE[payment]);
</script>

<span class={["inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium", appearance.tone]}>
  <Icon name={appearance.icon} class="size-4" />
  {PAYMENT_LABELS[payment]}
</span>
