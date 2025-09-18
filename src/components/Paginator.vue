<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
const props = defineProps({
  page: {
    type: Number,
    required: true,
  },
  totalPages: {
    type: Number,
    required: true,
  },
  isDarkMode: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["pageChange"]);

const handlePageChange = (newPage) => {
  if (newPage >= 1 && newPage <= props.totalPages && newPage !== props.page) {
    emit("pageChange", newPage);
  }
};
</script>

<template>
  <div
    :class="[
      'flex items-center justify-between px-6 py-4 border-t',
      props.isDarkMode
        ? 'bg-gray-800 border-gray-700'
        : 'bg-gray-50 border-gray-200',
    ]"
  >
    <!-- Información de paginación móvil -->
    <div class="flex-1 flex justify-between sm:hidden">
      <button
        @click="handlePageChange(props.page - 1)"
        :disabled="props.page === 1"
        :class="[
          'relative inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md transition-colors duration-200',
          props.isDarkMode
            ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed'
            : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed',
        ]"
      >
        Anterior
      </button>
      <button
        @click="handlePageChange(props.page + 1)"
        :disabled="props.page === props.totalPages"
        :class="[
          'ml-3 relative inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md transition-colors duration-200',
          props.isDarkMode
            ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed'
            : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed',
        ]"
      >
        Siguiente
      </button>
    </div>

    <!-- Información de paginación desktop -->
    <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-center">
      <nav
        class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
        aria-label="Pagination"
      >
        <!-- Botón anterior -->
        <button
          @click="handlePageChange(props.page - 1)"
          :disabled="props.page === 1"
          :class="[
            'relative inline-flex items-center px-3 py-2 rounded-l-md border text-sm font-medium transition-all duration-200',
            props.isDarkMode
              ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed'
              : 'border-gray-300 text-gray-500 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed',
          ]"
        >
          <span class="sr-only">Anterior</span>
          <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fill-rule="evenodd"
              d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
              clip-rule="evenodd"
            />
          </svg>
        </button>

        <!-- Indicador de página actual -->
        <span
          :class="[
            'relative inline-flex items-center px-4 py-2 border text-sm font-medium',
            props.isDarkMode
              ? 'border-gray-600 bg-gray-700 text-gray-200'
              : 'border-gray-300 bg-white text-gray-700',
          ]"
        >
          {{ props.page }} / {{ props.totalPages }}
        </span>

        <!-- Botón siguiente -->
        <button
          @click="handlePageChange(props.page + 1)"
          :disabled="props.page === props.totalPages"
          :class="[
            'relative inline-flex items-center px-3 py-2 rounded-r-md border text-sm font-medium transition-all duration-200',
            props.isDarkMode
              ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed'
              : 'border-gray-300 text-gray-500 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed',
          ]"
        >
          <span class="sr-only">Siguiente</span>
          <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fill-rule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </nav>
    </div>
  </div>
</template>
