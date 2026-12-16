<script setup lang="ts">
import Hero from '~/components/sections/Hero.vue'
import WhyManageReputation from '~/components/sections/WhyManageReputation.vue'
import WhenNeedReputation from '~/components/sections/WhenNeedReputation.vue'
import OurServices from '~/components/sections/OurServices.vue'
import SolveProblems from '~/components/sections/SolveProblems.vue'
import OurAchievements from '~/components/sections/OurAchievements.vue'
import TalkAboutUs from '~/components/sections/TalkAboutUs.vue'
import SharingExperience from '~/components/sections/SharingExperience.vue'
import Team from '~/components/sections/Team.vue'
import ContactForm from '~/components/sections/ContactForm.vue'
import Cases from '~/components/sections/Cases/index.vue'
import ContactFormAlt from '~/components/sections/ContactFormAlt.vue'
import FAQ from '~/components/sections/FAQ.vue'
import Reviews from '~/components/sections/Reviews.vue'
import type { CustomRuntimeConfig } from '~/types'

const config = useRuntimeConfig() as unknown as CustomRuntimeConfig

if (config.public.isProduction) {
  const siteUrl = 'https://digitaldyatel.ru/'
  const organizationId = `${siteUrl}#organization`
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'Digital Dyatel',
        url: siteUrl,
        email: config.public.email,
        telephone: config.public.phones.map(phone => phone.phoneRaw)
      },
      {
        '@type': 'WebSite',
        name: 'Digital Dyatel',
        url: siteUrl,
        publisher: { '@id': organizationId }
      }
    ]
  }

  useHead({
    link: [{ rel: 'canonical', href: siteUrl }],
    script: [{ type: 'application/ld+json', innerHTML: structuredData }]
  })
} else {
  useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
}
</script>

<template>
  <Hero />
  <WhyManageReputation />
  <WhenNeedReputation />
  <DeepScrollHookIntersection />
  <OurServices />
  <SolveProblems />
  <OurAchievements />
  <Team />
  <ContactForm />
  <Cases />
  <Reviews />
<!--  <TalkAboutUs />-->
  <SharingExperience v-if="!$config.public.hideSharingExperience" />
  <FAQ />
  <ContactFormAlt />
</template>
