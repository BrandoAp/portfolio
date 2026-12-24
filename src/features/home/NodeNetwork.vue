<script setup lang="ts">
import { useI18n } from '@/i18n/useI18n'

const { t } = useI18n()
</script>

<template>
  <svg
    viewBox="0 0 420 260"
    fill="none"
    role="img"
    :aria-label="t.hero.networkAlt"
    class="h-auto w-full"
  >
    <line class="stroke-diagram-line" x1="70" y1="60" x2="180" y2="95" stroke-width="1.5" />
    <line
      class="stroke-ink-primary"
      x1="180"
      y1="95"
      x2="310"
      y2="55"
      stroke-width="1.75"
      stroke-opacity="0.85"
    />
    <line
      class="stroke-ink-primary"
      x1="180"
      y1="95"
      x2="215"
      y2="175"
      stroke-width="1.75"
      stroke-opacity="0.85"
    />
    <line class="stroke-diagram-line" x1="70" y1="60" x2="95" y2="185" stroke-width="1.5" />
    <line class="stroke-diagram-line" x1="95" y1="185" x2="215" y2="175" stroke-width="1.5" />
    <line class="stroke-diagram-line" x1="215" y1="175" x2="350" y2="195" stroke-width="1.5" />
    <line class="stroke-diagram-line" x1="310" y1="55" x2="350" y2="195" stroke-width="1.5" />
    <line
      class="stroke-diagram-line"
      x1="310"
      y1="55"
      x2="215"
      y2="175"
      stroke-width="1.25"
      stroke-dasharray="4 4"
    />
    <line
      class="stroke-diagram-line"
      x1="40"
      y1="125"
      x2="180"
      y2="95"
      stroke-width="1.25"
      stroke-dasharray="4 4"
    />
    <line class="stroke-diagram-line" x1="40" y1="125" x2="95" y2="185" stroke-width="1.25" />

    <circle class="fill-navy-base stroke-accent-sky" cx="70" cy="60" r="6" stroke-width="1.5" />
    <circle
      class="fill-navy-base stroke-ink-secondary"
      cx="40"
      cy="125"
      r="4.5"
      stroke-width="1.5"
    />
    <circle
      class="fill-navy-base stroke-ink-secondary"
      cx="95"
      cy="185"
      r="5.5"
      stroke-width="1.5"
    />
    <circle class="fill-navy-base stroke-accent-sky" cx="350" cy="195" r="5.5" stroke-width="1.5" />

    <circle class="fill-ink-primary stroke-ink-primary" cx="180" cy="95" r="10" stroke-width="2" />
    <circle class="fill-dark-on-primary" cx="180" cy="95" r="3.5" />

    <circle class="fill-navy-base stroke-ink-primary" cx="310" cy="55" r="8" stroke-width="2" />
    <circle class="fill-ink-primary" cx="310" cy="55" r="2.5" />

    <circle class="fill-navy-base stroke-ink-primary" cx="215" cy="175" r="8" stroke-width="2" />
    <circle class="fill-ink-primary" cx="215" cy="175" r="2.5" />

    <text class="fill-ink-primary font-label" x="196" y="88" font-size="10" font-weight="600">
      MCP
    </text>
    <text class="fill-ink-primary font-label" x="324" y="52" font-size="10" font-weight="600">
      API
    </text>
    <text class="fill-ink-primary font-label" x="230" y="178" font-size="10" font-weight="600">
      ERP
    </text>
  </svg>
</template>
