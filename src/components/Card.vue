<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
const props = defineProps({
  className: {
    type: String,
    default: "",
  },
  isDarkMode: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <div
    :class="[
      'relative rounded-2xl border p-6 shadow-lg transition-all duration-300',
      props.isDarkMode
        ? 'border-gray-700/60 bg-gray-800'
        : 'border-gray-200/80 bg-gradient-to-br from-white via-gray-50 to-white',
      props.className,
    ]"
  >
    <!-- Header slot -->
    <div v-if="$slots.header" class="mb-4">
      <slot name="header" />
    </div>

    <!-- Body slot (contenido principal) -->
    <div v-if="$slots.default || $slots.body" class="mb-2">
      <slot name="body">
        <slot />
      </slot>
    </div>

    <!-- Footer slot -->
    <div
      v-if="$slots.footer"
      :class="[
        'mt-4 border-t pt-2',
        props.isDarkMode ? 'border-slate-600' : 'border-gray-200',
      ]"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
