 <script setup>
import { ref, computed, watch } from "vue";
import { Search, Frown } from "lucide-vue-next";
import Paginator from "./Paginator.vue";

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  pageSize: {
    type: Number,
    default: 6,
  },
  columns: {
    type: Number,
    default: 3,
  },
  filterPlaceholder: {
    type: String,
    default: "Buscar...",
  },
  filterFunction: {
    type: Function,
    default: null,
  },
  isDarkMode: {
    type: Boolean,
    default: false,
  },
  className: {
    type: String,
    default: "",
  },
});

const filter = ref("");
const page = ref(1);

// Filtrado de elementos
const filteredItems = computed(() => {
  if (!filter.value) return props.items;
  if (props.filterFunction) {
    return props.items.filter((item) =>
      props.filterFunction(item, filter.value)
    );
  }
  return props.items.filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(filter.value.toLowerCase())
    )
  );
});

// Cálculo de paginación
const totalPages = computed(
  () => Math.ceil(filteredItems.value.length / props.pageSize) || 1
);

const paginatedItems = computed(() =>
  filteredItems.value.slice(
    (page.value - 1) * props.pageSize,
    page.value * props.pageSize
  )
);

// Utilidad para mapear columns a clases Tailwind válidas
const gridColsClasses = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
  6: "md:grid-cols-6",
  7: "md:grid-cols-7",
  8: "md:grid-cols-8",
  9: "md:grid-cols-9",
  10: "md:grid-cols-10",
  11: "md:grid-cols-11",
  12: "md:grid-cols-12",
};

const getGridColsClass = (cols) => gridColsClasses[cols] || gridColsClasses[3];

// Resetear página cuando cambie el filtro
watch([filter, () => props.items], () => {
  page.value = 1;
});

const handlePageChange = (newPage) => {
  page.value = newPage;
};
</script>

<template>
  <div :class="['w-full', props.className]">
    <!-- Buscador -->
    <div class="flex items-center justify-between mb-4">
      <div class="relative flex-1">
        <Search
          :class="[
            'absolute top-1/2 left-3 z-20 h-5 w-5 -translate-y-1/2 transform transition-colors duration-200',
            props.isDarkMode
              ? 'text-slate-400 hover:text-slate-300'
              : 'text-gray-400 hover:text-gray-500',
          ]"
        />
        <input
          type="text"
          :class="[
            'w-full rounded-xl border py-3 pr-4 pl-11 backdrop-blur-sm transition-all duration-300 outline-none focus:ring-2',
            props.isDarkMode
              ? 'border-slate-600 bg-slate-800/50 text-slate-100 placeholder-slate-400 focus:border-blue-400 focus:ring-blue-400/20'
              : 'border-gray-300 bg-white/80 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500/20',
          ]"
          :placeholder="props.filterPlaceholder"
          v-model="filter"
        />
      </div>
      <div
        :class="[
          'ml-4 text-sm',
          props.isDarkMode ? 'text-gray-400' : 'text-gray-500',
        ]"
      >
        {{ filteredItems.length }} resultados
      </div>
    </div>

    <!-- Grilla de Cards -->
    <div
      :class="[
        'grid grid-cols-1 gap-6 pb-4 sm:grid-cols-2 min-h-[220px]',
        getGridColsClass(props.columns),
      ]"
    >
      <!-- Estado vacío -->
      <div
        v-if="paginatedItems.length === 0"
        :class="[
          'col-span-full row-span-full flex min-h-[200px] w-full flex-col items-center justify-center px-6 py-12 text-center',
          props.isDarkMode ? 'text-slate-400' : 'text-gray-500',
        ]"
      >
        <Frown
          :class="[
            'h-12 w-12',
            props.isDarkMode ? 'text-slate-500' : 'text-gray-400',
          ]"
        />
        <span class="text-sm font-medium"> No se encontraron resultados </span>
        <span class="text-xs opacity-60">
          Intenta con otros términos de búsqueda
        </span>
      </div>

      <!-- Renderizado de items -->
      <div v-else v-for="(item, idx) in paginatedItems" :key="idx">
        <slot :item="item" :index="idx" />
      </div>
    </div>

    <!-- Paginación -->
    <div v-if="totalPages > 1" class="mt-4">
      <Paginator
        :page="page"
        :totalPages="totalPages"
        :isDarkMode="props.isDarkMode"
        @pageChange="handlePageChange"
      />
    </div>
  </div>
</template>
