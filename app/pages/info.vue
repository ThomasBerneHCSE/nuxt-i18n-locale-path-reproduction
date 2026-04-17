<script lang="ts" setup>
const localePath = useLocalePath()

// Works with intellisense but doesn't allow to put variable in path
const path1 = localePath('info')

// [BUG] - No intellisense. The typedPages props doesn't works with this example
const path2 = localePath({ name:'info' })

navigateTo(path2)
</script>

<template>
  <div>
    info
  </div>
</template>
