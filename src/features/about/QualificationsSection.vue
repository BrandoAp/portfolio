<script setup lang="ts">
import PageSection from '@/components/ui/PageSection.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { useI18n } from '@/i18n/useI18n'
import CertificationList from './CertificationList.vue'
import EducationList from './EducationList.vue'

const { t } = useI18n()
</script>

<template>
  <PageSection id="formacion">
    <div class="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
      <div class="flex flex-col gap-gutter-lg lg:col-span-5">
        <SectionTitle>{{ t.education.title }}</SectionTitle>
        <EducationList />
      </div>
      <div class="flex flex-col gap-gutter-lg lg:col-span-7">
        <SectionTitle>{{ t.certifications.title }}</SectionTitle>
        <CertificationList />
      </div>
    </div>
  </PageSection>
</template>
