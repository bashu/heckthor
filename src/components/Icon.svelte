<script lang="ts">
  type IconName = "check" | "clock" | "alert" | "download" | "info" | "arrow" | "file";

  let { name, class: className = "size-5" }: { name: IconName; class?: string } = $props();
</script>

<svg
  class={["shrink-0", className]}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  focusable="false"
>
  {#if name === "check"}
    <path d="M20 6 9 17l-5-5" />
  {:else if name === "clock"}
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  {:else if name === "alert"}
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4M12 16h.01" />
  {:else if name === "download"}
    <path d="M12 4v11M7 10l5 5 5-5M4 20h16" />
  {:else if name === "info"}
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  {:else if name === "arrow"}
    <path d="M6 4v8a4 4 0 0 0 4 4h9M15 12l4 4-4 4" />
  {:else if name === "file"}
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  {/if}
</svg>
