/* eslint-disable */
<script setup>
import { ref, watch, computed } from "vue";
import { Search, Plus, Frown } from "lucide-vue-next";
import Modal from "./Modal.vue";

const props = defineProps({
  columns: {
    type: Array,
    required: true,
  },
  data: {
    type: Array,
    required: true,
  },
  isDarkMode: {
    type: Boolean,
    default: false,
  },
  pageSize: {
    type: Number,
    default: 5,
  },
  filterPlaceholder: {
    type: String,
    default: "Buscar...",
  },
  filterFunction: {
    type: Function,
    default: null,
  },
  className: {
    type: String,
    default: "",
  },
  onAddClick: {
    type: Function,
    default: null,
  },
  onSearchChange: {
    type: Function,
    default: null,
  },
  onRowClick: {
    type: Function,
    default: null,
  },
});

const filter = ref("");
const page = ref(1);
const debounceRef = ref(null);
const isModalOpen = ref(false);

const openModal = () => {
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};

const filteredData = computed(() => {
  if (props.onSearchChange) return props.data;
  if (!filter.value) return props.data;
  if (props.filterFunction)
    return props.data.filter((r) => props.filterFunction(r, filter.value));
  return props.data.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(filter.value.toLowerCase())
    )
  );
});

const totalPages = computed(() =>
  props.onSearchChange
    ? Math.ceil(props.data.length / props.pageSize) || 1
    : Math.ceil(filteredData.value.length / props.pageSize) || 1
);

const paginatedData = computed(() =>
  props.onSearchChange
    ? props.data
    : filteredData.value.slice(
        (page.value - 1) * props.pageSize,
        page.value * props.pageSize
      )
);

watch(filter, (val) => {
  if (!props.onSearchChange) return;
  if (debounceRef.value) clearTimeout(debounceRef.value);
  debounceRef.value = setTimeout(() => {
    props.onSearchChange?.(val);
  }, 400);
});

watch([filter, () => props.data], () => {
  page.value = 1;
});
</script>

<template>
  <div
    :class="[
      'w-full bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-xl',
      props.className,
    ]"
  >
    <!-- Header: Filtro y acciones -->
    <div
      class="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200"
    >
      <div
        class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <!-- Buscador -->
        <div class="relative flex-1 max-w-md">
          <Search
            class="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
          />
          <input
            type="text"
            :placeholder="props.filterPlaceholder ?? 'Buscar...'"
            v-model="filter"
            class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg bg-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        <!-- Botón de acción -->
        <div v-if="props.onAddClick" class="flex">
          <button
            @click="openModal"
            class="inline-flex items-center gap-2 bg-gradient-to-r from-lime-600 to-green-600 hover:from-lime-700 hover:to-green-700 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            <Plus class="h-4 w-4" />
            Agregar
          </button>
        </div>
      </div>
    </div>

    <!-- Tabla -->
    <div class="overflow-hidden">
      <div class="overflow-x-auto overflow-y-auto">
        <table class="min-w-full">
          <thead>
            <tr
              :class="[
                'border-y',
                props.isDarkMode
                  ? 'bg-gradient-to-r from-slate-800 to-slate-700 text-slate-200 border-slate-600'
                  : 'bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 border-gray-200',
              ]"
            >
              <th
                v-for="col in props.columns"
                :key="String(col.key)"
                class="px-6 py-4 text-center text-xs font-bold tracking-wider uppercase transition-colors duration-200"
              >
                {{ col.header }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-opacity-10 divide-y">
            <!-- Estado vacío -->
            <tr v-if="paginatedData.length === 0">
              <td
                :colspan="props.columns.length"
                :class="[
                  'px-6 py-12 text-center',
                  props.isDarkMode ? 'text-slate-400' : 'text-gray-500',
                ]"
              >
                <div class="flex flex-col items-center space-y-3">
                  <Frown
                    :class="[
                      'h-12 w-12',
                      props.isDarkMode ? 'text-slate-500' : 'text-gray-400',
                    ]"
                  />
                  <span class="text-sm font-medium">
                    No se encontraron resultados
                  </span>
                  <span class="text-xs opacity-60">
                    Intenta con otros términos de búsqueda
                  </span>
                </div>
              </td>
            </tr>

            <!-- Filas de datos -->
            <tr
              v-for="(row, idx) in paginatedData"
              :key="idx"
              :class="[
                'transition-all duration-200 hover:scale-[1.01] hover:transform',
                props.isDarkMode
                  ? 'border-slate-700/30 hover:bg-slate-700/30'
                  : 'border-gray-100 hover:bg-blue-50/50',
                props.onRowClick ? 'cursor-pointer' : '',
              ]"
              @click="props.onRowClick ? props.onRowClick(row) : undefined"
            >
              <td
                v-for="col in props.columns"
                :key="String(col.key)"
                :class="[
                  'px-6 py-4',
                  props.isDarkMode ? 'text-slate-200' : 'text-gray-700',
                ]"
              >
                {{ col.render ? col.render(row) : row[col.key] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Paginación -->
    <div
      v-if="totalPages > 1"
      :class="[
        'px-6 py-4 flex items-center justify-between border-t',
        props.isDarkMode
          ? 'bg-gray-800 border-gray-700'
          : 'bg-gray-50 border-gray-200',
      ]"
    >
      <div class="flex-1 flex justify-between sm:hidden">
        <!-- Paginación móvil -->
        <button
          @click="page = Math.max(1, page - 1)"
          :disabled="page === 1"
          class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Anterior
        </button>
        <button
          @click="page = Math.min(totalPages, page + 1)"
          :disabled="page === totalPages"
          class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Siguiente
        </button>
      </div>

      <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <!-- Info de paginación -->
        <div>
          <p
            :class="[
              'text-sm',
              props.isDarkMode ? 'text-gray-300' : 'text-gray-700',
            ]"
          >
            Mostrando
            <span class="font-medium">{{
              (page - 1) * (props.pageSize ?? 5) + 1
            }}</span>
            a
            <span class="font-medium">{{
              Math.min(page * (props.pageSize ?? 5), filteredData.length)
            }}</span>
            de
            <span class="font-medium">{{ filteredData.length }}</span>
            resultados
          </p>
        </div>

        <!-- Controles de paginación -->
        <div>
          <nav
            class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
            aria-label="Pagination"
          >
            <button
              @click="page = Math.max(1, page - 1)"
              :disabled="page === 1"
              class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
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

            <span
              class="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700"
            >
              {{ page }} / {{ totalPages }}
            </span>

            <button
              @click="page = Math.min(totalPages, page + 1)"
              :disabled="page === totalPages"
              class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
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
    </div>
  </div>

  <!-- Modal -->
  <Modal
    :isOpen="isModalOpen"
    @close="closeModal"
    title="Ejemplo De Componente Modal"
    size="md"
    :isDarkMode="props.isDarkMode"
  >
    <div class="space-y-4">
      <!-- Ejemplo de formulario -->
      <div class="space-y-4">
        <!-- Campo Nombre -->
        <div>
          <label class="block text-sm font-medium text-gray-800 mb-2">
            Nombre
          </label>
          <input
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Ingrese el nombre"
          />
        </div>

        <!-- Campo Descripción -->
        <div>
          <label class="block text-sm font-medium text-gray-800 mb-2">
            Descripción
          </label>
          <input
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Ingrese la descripción"
          />
        </div>

        <!-- Campo Proceso (select) -->
        <div>
          <label class="block text-sm font-medium text-gray-800 mb-2">
            Proceso
          </label>
          <select
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            <option value="" disabled selected>Buscar proceso...</option>
          </select>
        </div>
      </div>

      <!-- Botones -->
      <div class="flex justify-end gap-3 pt-4">
        <button
          @click="closeModal"
          class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Guardar
        </button>
      </div>
    </div>
  </Modal>
</template>
