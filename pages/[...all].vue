<script setup lang="ts">
import { navigateTo } from '#app'

if (useRoute().path === '/sitemap.xml') {
  throw createError({ statusCode: 404 })
}

await navigateTo('/', { redirectCode: 301 })
</script>

<template />
