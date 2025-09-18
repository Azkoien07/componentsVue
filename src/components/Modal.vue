<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { X } from "lucide-vue-next";
import { computed, onMounted, onUnmounted } from "vue";

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    default: "",
  },
  size: {
    type: String,
    default: "md",
    validator: (value) => ["sm", "md", "lg", "xl"].includes(value),
  },
  isDarkMode: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["close"]);

const modalSize = computed(() => {
  const sizes = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };
  return sizes[props.size];
});

const handleEscape = (event) => {
  if (event.key === "Escape") {
    emit("close");
  }
};

const handleBackdropClick = (event) => {
  if (event.target === event.currentTarget) {
    emit("close");
  }
};

onMounted(() => {
  document.addEventListener("keydown", handleEscape);
});

onUnmounted(() => {
  document.removeEventListener("keydown", handleEscape);
});
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center h-full p-4 bg-black/70 backdrop-blur-sm"
      @click="handleBackdropClick"
    >
      <div
        v-if="isOpen"
        :class="[
          'w-full transform rounded-3xl shadow-2xl',
          isDarkMode
            ? 'border border-slate-700/50 bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 text-slate-100'
            : 'border border-gray-200/80 bg-white text-gray-900',
          modalSize,
        ]"
        @click.stop
      >
        <!-- Header con diseño premium -->
        <div
          :class="[
            'flex items-center justify-between p-6 pb-4',
            title ? 'border-opacity-20 border-b' : '',
            isDarkMode ? 'border-slate-700/50' : 'border-gray-200/60',
          ]"
        >
          <div v-if="title" class="flex items-center space-x-3">
            <div
              :class="[
                'h-8 w-1 rounded-full',
                isDarkMode
                  ? 'bg-gradient-to-b from-blue-500 to-blue-600'
                  : 'bg-gradient-to-b from-lime-500 to-lime-600',
              ]"
            />
            <h2
              :class="[
                'text-xl font-bold tracking-tight',
                isDarkMode ? 'text-slate-100 drop-shadow-sm' : 'text-gray-900',
              ]"
            >
              {{ title }}
            </h2>
          </div>

          <button
            @click="emit('close')"
            :class="[
              'group relative rounded-xl p-2.5 transition-all duration-200 transform ring-0 hover:scale-105 hover:ring-2 active:scale-95',
              isDarkMode
                ? 'hover:bg-slate-700/70 hover:shadow-lg hover:shadow-slate-900/20 active:bg-slate-600/80 hover:ring-blue-400'
                : 'hover:bg-gray-100/80 hover:shadow-lg hover:shadow-gray-900/10 active:bg-gray-200/60 hover:ring-lime-500',
            ]"
            aria-label="Cerrar modal"
          >
            <X
              :class="[
                'h-6 w-6 transition-all duration-200 group-hover:rotate-90',
                isDarkMode
                  ? 'text-slate-400 group-hover:text-slate-200'
                  : 'text-gray-500 group-hover:text-gray-700',
              ]"
            />

            <!-- Efecto de hover sutil -->
            <div
              :class="[
                'absolute inset-0 rounded-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100',
                isDarkMode
                  ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10'
                  : 'bg-gradient-to-r from-lime-500/5 to-lime-500/5',
              ]"
            />
          </button>
        </div>

        <!-- Contenido con mejor spacing y efectos -->
        <div :class="['px-6 pb-6 relative', title ? 'pt-4' : 'pt-2']">
          <!-- Contenido principal -->
          <div class="relative z-10">
            <slot />
          </div>

          <!-- Efecto de iluminación sutil en el fondo -->
          <div
            :class="[
              'absolute top-0 left-1/2 h-32 w-96 -translate-x-1/2 transform opacity-30 blur-3xl',
              isDarkMode
                ? 'bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20'
                : 'bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-blue-400/10',
            ]"
          />
        </div>

        <!-- Borde interior sutil para más elegancia -->
        <div
          :class="[
            'pointer-events-none absolute inset-0 rounded-3xl',
            isDarkMode
              ? 'ring-1 ring-white/10 ring-inset'
              : 'ring-1 ring-black/5 ring-inset',
          ]"
        />
      </div>
    </div>
  </Teleport>
</template>
