<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import Select from 'primevue/select';

import { setLocale, SUPPORTED_LOCALES, type SupportedLocale } from '@/i18n';

const { t, locale } = useI18n();
const settingsStore = useSettingsStore();

const options = computed(() =>
  SUPPORTED_LOCALES.map((code) => ({
    code,
    label: t(`language.${code}`),
  })),
);

const selected = computed({
  get: () => options.value.find((o) => o.code === locale.value) ?? options.value[0],
  set: (opt) => {
    if (opt) {
      setLocale(opt.code as SupportedLocale);
      settingsStore.language = opt.code as 'en' | 'zh-CN';
    }
  },
});
</script>

<template>
  <Select
    v-model="selected"
    :options="options"
    option-label="label"
    size="small"
    class="m-1"
    :title="t('language.switcher')"
  >
    <template #value="{ value }">
      <span class="text-sm">{{ value?.label ?? '' }}</span>
    </template>
    <template #option="{ option }">
      <span>{{ option.label }}</span>
    </template>
  </Select>
</template>
