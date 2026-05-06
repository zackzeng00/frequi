<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import { FtWsMessageTypes } from '@/types/wsMessageTypes';

const { t } = useI18n();

const settingsStore = useSettingsStore();
const colorStore = useColorStore();
const layoutStore = useLayoutStore();

const timezoneOptions = ['UTC', Intl.DateTimeFormat().resolvedOptions().timeZone];
const openTradesOptions = computed(() => [
  { value: OpenTradeVizOptions.showPill, text: t('settings.openTradesShowPill') },
  { value: OpenTradeVizOptions.asTitle, text: t('settings.openTradesAsTitle') },
  { value: OpenTradeVizOptions.noOpenTrades, text: t('settings.openTradesNone') },
]);
const colorPreferenceOptions = computed(() => [
  { value: ColorPreferences.GREEN_UP, text: t('settings.colorGreenUp') },
  { value: ColorPreferences.RED_UP, text: t('settings.colorRedUp') },
]);

const resetDynamicLayout = () => {
  layoutStore.resetTradingLayout();
  layoutStore.resetDashboardLayout();
  showAlert('Layouts have been reset.');
};
</script>

<template>
  <Card class="mx-auto mt-3 p-4 max-w-4xl">
    <template #title>{{ t('settings.title') }}</template>
    <template #content>
      <div class="flex flex-col gap-4 text-start dark:text-surface-300">
        <p class="text-left">{{ t('settings.uiVersion') }}: {{ settingsStore.uiVersion }}</p>

        <div class="border border-surface-400 rounded-sm p-4 space-y-4">
          <h4 class="text-xl font-semibold">{{ t('settings.language') }}</h4>
          <div class="space-y-1">
            <LanguageSelect />
            <small class="block text-surface-600 dark:text-surface-400">
              {{ t('settings.languageHint') }}
            </small>
          </div>
        </div>

        <div class="border border-surface-400 rounded-sm p-4 space-y-4">
          <h4 class="text-xl font-semibold">{{ t('settings.uiSection') }}</h4>

          <BaseCheckbox v-model="layoutStore.layoutLocked" class="space-y-1">
            {{ t('settings.lockDynamicLayouts') }}
            <template #hint>
              {{ t('settings.lockDynamicLayoutsHint') }}
            </template>
          </BaseCheckbox>

          <div class="flex flex-row items-center gap-2 space-y-2">
            <Button severity="secondary" size="small" class="mb-0" @click="resetDynamicLayout">
              {{ t('settings.resetLayout') }}
            </Button>
            <small class="block text-surface-600 dark:text-surface-400">
              {{ t('settings.resetLayoutHint') }}
            </small>
          </div>

          <Divider />

          <div class="space-y-1">
            <label class="block text-sm">{{ t('settings.showOpenTradesInHeader') }}</label>
            <Select
              v-model="settingsStore.openTradesInTitle"
              :options="openTradesOptions"
              option-label="text"
              option-value="value"
              size="small"
              class="w-full"
            />
            <small class="text-surface-600 dark:text-surface-400">
              {{ t('settings.openTradesHint') }}
            </small>
          </div>

          <div class="space-y-1">
            <label class="block text-sm">{{ t('settings.utcTimezone') }}</label>
            <Select
              v-model="settingsStore.timezone"
              :options="timezoneOptions"
              class="w-full"
              size="small"
            />
            <small class="text-surface-600 dark:text-surface-400">
              {{ t('settings.timezoneHint') }}
            </small>
          </div>

          <BaseCheckbox v-model="settingsStore.backgroundSync" class="space-y-1">
            {{ t('settings.backgroundSync') }}
            <template #hint> {{ t('settings.backgroundSyncHint') }} </template>
          </BaseCheckbox>

          <BaseCheckbox v-model="settingsStore.confirmDialog" class="space-y-1">
            {{ t('settings.confirmDialogs') }}
            <template #hint
              >{{ t('settings.confirmDialogsHintLine1') }}<br />
              {{ t('settings.confirmDialogsHintLine2') }}
              <i-mdi-run-fast class="text-yellow-300 inline" />
              <i-mdi-alert class="text-yellow-300 inline" />
              {{ t('settings.confirmDialogsHintLine3') }}
            </template>
          </BaseCheckbox>

          <BaseCheckbox v-model="settingsStore.multiPaneButtonsShowText" class="space-y-1">
            {{ t('settings.showTextOnMultiPane') }}
            <template #hint>{{ t('settings.showTextOnMultiPaneHint') }}</template>
          </BaseCheckbox>
        </div>

        <div class="border border-surface-400 rounded-sm p-4 space-y-4">
          <h4 class="text-lg font-semibold">{{ t('settings.chartSettings') }}</h4>

          <div class="space-y-1">
            <label class="block text-sm">{{ t('settings.chartScaleSide') }}</label>
            <div class="flex gap-4">
              <div class="flex items-center">
                <RadioButton v-model="settingsStore.chartLabelSide" value="left" size="small" />
                <label class="ml-2">{{ t('settings.chartScaleLeft') }}</label>
              </div>
              <div class="flex items-center">
                <RadioButton v-model="settingsStore.chartLabelSide" value="right" size="small" />
                <label class="ml-2">{{ t('settings.chartScaleRight') }}</label>
              </div>
            </div>
            <small class="text-surface-600 dark:text-surface-400">
              {{ t('settings.chartScaleHint') }}
            </small>
          </div>

          <BaseCheckbox v-model="settingsStore.useHeikinAshiCandles" class="space-y-1">
            {{ t('settings.useHeikinAshi') }}
            <template #hint>{{ t('settings.useHeikinAshiHint') }}</template>
          </BaseCheckbox>

          <BaseCheckbox v-model="settingsStore.useReducedPairCalls" class="space-y-1">
            {{ t('settings.reducedPairCalls') }}
            <template #hint>{{ t('settings.reducedPairCallsHint') }}</template>
          </BaseCheckbox>

          <div>
            <p>{{ t('settings.defaultCandleCount') }}</p>
            <div class="flex flex-row gap-5 w-full items-center">
              <Slider
                v-model="settingsStore.chartDefaultCandleCount"
                class="flex-1"
                :step="50"
                :min="100"
                :max="2000"
              />
              <InputNumber
                v-model="settingsStore.chartDefaultCandleCount"
                :step="50"
                :min="100"
                :max="2000"
                size="small"
              />
            </div>
          </div>

          <div class="space-y-1">
            <label class="block">{{ t('settings.candleColorPreference') }}</label>
            <div class="flex flex-row gap-5 items-center">
              <div
                v-for="option in colorPreferenceOptions"
                :key="option.value"
                class="flex items-center"
              >
                <RadioButton
                  v-model="colorStore.colorPreference"
                  :value="option.value"
                  :input-id="`input-id${option.value}`"
                  size="small"
                  @change="colorStore.updateProfitLossColor"
                />
                <label :for="`input-id${option.value}`" class="ml-2 flex items-center">
                  <span class="mr-2">{{ option.text }}</span>
                  <i-mdi-arrow-up-thin
                    :color="
                      option.value === ColorPreferences.GREEN_UP
                        ? colorStore.colorProfit
                        : colorStore.colorLoss
                    "
                    class="-ml-2"
                  />
                  <i-mdi-arrow-down-thin
                    :color="
                      option.value === ColorPreferences.GREEN_UP
                        ? colorStore.colorLoss
                        : colorStore.colorProfit
                    "
                    class="-ml-2"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        <div class="border rounded-sm p-4 space-y-4">
          <h4 class="text-lg font-semibold">{{ t('settings.notificationSettings') }}</h4>
          <div class="space-y-2">
            <BaseCheckbox v-model="settingsStore.notifications[FtWsMessageTypes.entryFill]">
              {{ t('settings.entryNotifications') }}
            </BaseCheckbox>
            <BaseCheckbox v-model="settingsStore.notifications[FtWsMessageTypes.exitFill]">
              {{ t('settings.exitNotifications') }}
            </BaseCheckbox>
            <BaseCheckbox v-model="settingsStore.notifications[FtWsMessageTypes.entryCancel]">
              {{ t('settings.entryCancelNotifications') }}
            </BaseCheckbox>
            <BaseCheckbox v-model="settingsStore.notifications[FtWsMessageTypes.exitCancel]">
              {{ t('settings.exitCancelNotifications') }}
            </BaseCheckbox>
          </div>
        </div>

        <div class="border rounded-sm p-4 space-y-4">
          <h4 class="text-lg font-semibold">{{ t('settings.backtestingSettings') }}</h4>
          <div>
            <label for="backtestMetrics" class="block text-sm">
              {{ t('settings.backtestingMetrics') }}
            </label>
            <MultiSelect
              id="backtestMetrics"
              v-model="settingsStore.backtestAdditionalMetrics"
              :options="availableBacktestMetrics"
              option-label="header"
              option-value="field"
              class="w-full"
              size="small"
              display="chip"
            />
            <small class="text-surface-600 dark:text-surface-400">
              {{ t('settings.backtestingMetricsHint') }}
            </small>
          </div>
        </div>
      </div>
    </template>
  </Card>
</template>
