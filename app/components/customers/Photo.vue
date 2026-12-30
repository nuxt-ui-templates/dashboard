<script setup lang="ts">
const emit = defineEmits<{ error: [event: Event] }>()
const photo = useTemplateRef('photo')

// A server-rendered image can fail before Vue attaches UAvatar's error listener.
onMounted(() => {
  const image = photo.value
  if (image?.complete && !image.naturalWidth) {
    emit('error', new Event('error'))
  }
})
</script>

<template>
  <img ref="photo" @error="emit('error', $event)">
</template>
