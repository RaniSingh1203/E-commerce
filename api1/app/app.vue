<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ]
})

const title = 'API Trial'
const description = 'Nuxt UI + API + i18n project'

useSeoMeta({
  title,
  description
})
</script>

<template>
  <UApp>

    <UHeader>
      <template #left>
        <NuxtLink to="/" class="text-lg font-bold">
          API Trial
        </NuxtLink>
      </template>

      <template #right>
        <UColorModeButton />
      </template>
    </UHeader>

    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <UFooter>
      <p class="text-center text-sm w-full">
        Built with Nuxt UI • © {{ new Date().getFullYear() }}
      </p>
    </UFooter>

  </UApp>
</template>