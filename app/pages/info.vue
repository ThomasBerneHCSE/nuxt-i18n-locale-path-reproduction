<script lang="ts" setup>
const localePath = useLocalePath()

// Works with intellisense but doesn't allow to put variable in path
const path1 = localePath('index')

// [BUG] - No intellisense. The typedPages props doesn't works with this example
const path2 = localePath({ name:'' })

navigateTo(path2)
</script>

<template>
  <div>
    info

    <NuxtLinkLocale :to="{ name:'index' }">

      <button>go to index</button>
    </NuxtLinkLocale>
  </div>
</template>
