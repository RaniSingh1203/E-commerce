<script setup lang="ts">
const { setLocale } = useI18n()
</script>

<template>
  <div>
    <header style="display:flex; justify-content:space-between; padding:10px">
      <h2>Api Trial</h2>

      <select @change="setLocale(($event.target as HTMLSelectElement).value)">
        <option value="en">English</option>
        <option value="fr">French</option>
        <option value="hi">Hindi</option>
      </select>

    </header>

    <slot />
  </div>
</template>