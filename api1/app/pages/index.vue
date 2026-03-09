<script setup lang="ts">
const { t,messages,locale } = useI18n()

const userStore = useUserStore()
const { fetchUsers } = useUser()

await fetchUsers()
console.log("Current locale:", locale.value)
console.log(messages.value)
</script>

<template>

  <div class="p-8">
 
    <h1 class="text-center text-2xl font-bold mb-8">
      {{ t('user') }}
    </h1>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

      <UCard
        v-for="u in userStore.users"
        :key="u.id"
        class="p-6 shadow-xl rounded-2xl break-words 
        bg-gradient-to-r from-purple-300 via-purple-200 to-pink-100
      hover:from-purple-400 hover:via-purple-300 hover:to-pink-200
      hover:text-white
        dark:bg-gradient-to-r from-purple-300/80 via-purple-200/80 to-pink-100/80
        dark:hover:from-purple-300/10 via-purple-200/10 to-pink-100/50
      hover:text-white transition-all duration-300"
>
        <div class="space-y-2">
          <p><strong>{{ t('name') }}:</strong> {{ u.name }}</p>
          <p><strong>{{ t('username') }}:</strong> {{ u.username }}</p>
          <p><strong>{{ t('email') }}:</strong> {{ u.email }}</p>

          <p><strong>{{ t('street') }}:</strong> {{ u.address.street }}</p>
          <p><strong>{{ t('city') }}:</strong> {{ u.address.city }}</p>
          <p><strong>{{ t('zipcode') }}:</strong> {{ u.address.zipcode }}</p>

          <p><strong>{{ t('latitude') }}:</strong> {{ u.address.geo.lat }}</p>
          <p><strong>{{ t('longitude') }}:</strong> {{ u.address.geo.lng }}</p>

          <p><strong>{{ t('phone') }}:</strong> {{ u.phone }}</p>
          <p><strong>{{ t('website') }}:</strong> {{ u.website }}</p>

          <p><strong>{{ t('company') }}:</strong> {{ u.company.name }}</p>
          <p><strong>{{ t('catchphrase') }}:</strong> {{ u.company.catchPhrase }}</p>

        </div>
      </UCard>

    </div>
  </div>
</template>