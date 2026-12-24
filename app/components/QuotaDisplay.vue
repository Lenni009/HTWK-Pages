<script setup lang="ts">
import { formatFileSize } from '~/utils/filesize';

const props = defineProps<{
  totalQuota: number;
  usedQuota: number;
}>();

const usedQuotaPercentage = computed(() => (props.usedQuota / props.totalQuota) * 100);

const colours: Record<'red' | 'yellow' | 'green', { colour: string; threshold: number }> = {
  green: { colour: '--p-button-primary-background', threshold: 0 },
  yellow: { colour: '--p-button-warn-background', threshold: 70 },
  red: { colour: '--p-button-danger-background', threshold: 90 },
};

function getQuotaColour(quotaPercent: number) {
  if (quotaPercent >= colours.red.threshold) {
    return colours.red.colour;
  }

  if (quotaPercent >= colours.yellow.threshold) {
    return colours.yellow.colour;
  }

  return colours.green.colour;
}

const quotaColour = computed<string>(() => {
  const colour = getQuotaColour(usedQuotaPercentage.value);
  return `var(${colour})`;
});
</script>

<template>
  <div class="quota-meter">
    <div class="meter-wrapper">
      <p class="quota-display m-0">{{ formatFileSize(usedQuota) }} / {{ formatFileSize(totalQuota) }}</p>
      <ProgressBar :value="usedQuotaPercentage" />
    </div>
    <Button
      v-tooltip.bottom="'Mehr Speicher anfragen'"
      as="a"
      class="upgrade-button"
      icon="oi oi-arrow-circle-up"
      href="mailto:fsr.fim@lists.htwk-leipzig.de"
      size="small"
      rounded
    />
  </div>
</template>

<style scoped>
.quota-meter {
  --p-progressbar-value-background: v-bind(quotaColour);
  display: flex;
  align-items: center;
  margin-inline-start: auto;
  flex: 1;
  max-width: 300px;
  min-width: min(100%, 200px);
  gap: 0.25rem;

  .meter-wrapper {
    flex: 1;

    .quota-display {
      text-align: center;
      font-size: smaller;
    }
  }

  .upgrade-button {
    text-decoration: none;
  }
}
</style>
