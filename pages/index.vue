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
import FreeAudit from "~/components/sections/FreeAudit.vue";
</script>

<template>
  <Hero />
  <WhyManageReputation />
  <FreeAudit />
  <DeepScrollHookIntersection />
  <OurServices />
  <SolveProblems />
  <OurAchievements />
  <ContactForm />
  <Cases />
  <Reviews />
<!--  <TalkAboutUs />-->
  <SharingExperience v-if="!$config.public.hideSharingExperience" />
  <FAQ />
  <ContactFormAlt />
</template>
