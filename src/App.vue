<template>
  <img alt="Vue logo" src="./assets/logo.png" />
  <h1 class="text-3xl font-bold text-gray-800 mb-8">Dashboard SENA</h1>
  <!-- Sección DataTable -->
  <div style="max-width: 900px; margin: 40px auto">
    <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
      Componente DataTable
    </h2>
    <DataTable
      :columns="columns"
      :data="rows"
      :isDarkMode="false"
      :pageSize="5"
      filterPlaceholder="Filtrar por nombre..."
      :onAddClick="onAddClick"
      :onRowClick="onRowClick"
    />
  </div>

  <!-- Sección Cards -->
  <div style="max-width: 1200px; margin: 40px auto">
    <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
      Componentes Card
    </h2>

    <!-- Ejemplo de Card individual -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-700 mb-4">Card Individual</h3>
      <div style="max-width: 400px; margin: 0 auto">
        <Card :isDarkMode="false">
          <template #header>
            <h4 class="text-lg font-bold text-gray-800">Ejemplo de Card</h4>
          </template>
          <template #body>
            <p class="text-gray-600">
              Este es un ejemplo de contenido del cuerpo de la card. Puedes
              agregar cualquier contenido aquí.
            </p>
          </template>
          <template #footer>
            <div class="flex justify-end space-x-2">
              <button
                class="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
              >
                Cancelar
              </button>
              <button
                class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Aceptar
              </button>
            </div>
          </template>
        </Card>
      </div>
    </div>

    <!-- Ejemplo de CardGrid -->
    <div>
      <h3 class="text-lg font-semibold text-gray-700 mb-4">CardGrid</h3>
      <CardGrid
        :items="cardItems"
        :pageSize="6"
        :columns="3"
        :isDarkMode="false"
        filterPlaceholder="Buscar empleados..."
        :filterFunction="filterEmployees"
      >
        <template #default="{ item }">
          <Card
            :isDarkMode="false"
            class="h-full hover:shadow-xl transition-shadow duration-300"
          >
            <template #header>
              <div class="flex items-center space-x-3">
                <div
                  class="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
                >
                  <span class="text-white font-bold text-sm">
                    {{ item.name.charAt(0).toUpperCase() }}
                  </span>
                </div>
                <div>
                  <h4 class="text-lg font-bold text-gray-800">
                    {{ item.name }}
                  </h4>
                  <p class="text-sm text-gray-500">{{ item.position }}</p>
                </div>
              </div>
            </template>
            <template #body>
              <div class="space-y-2">
                <p class="text-sm text-gray-600">
                  <span class="font-medium">Email:</span> {{ item.email }}
                </p>
                <p class="text-sm text-gray-600">
                  <span class="font-medium">Departamento:</span>
                  {{ item.department }}
                </p>
                <p class="text-sm text-gray-600">
                  <span class="font-medium">Teléfono:</span> {{ item.phone }}
                </p>
              </div>
            </template>
            <template #footer>
              <div class="flex justify-between items-center">
                <span
                  :class="[
                    'px-2 py-1 rounded-full text-xs font-medium',
                    item.status === 'Activo'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800',
                  ]"
                >
                  {{ item.status }}
                </span>
                <button
                  @click="viewEmployee(item)"
                  class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
                >
                  Ver perfil
                </button>
              </div>
            </template>
          </Card>
        </template>
      </CardGrid>
    </div>
  </div>
</template>

<script setup>
import DataTable from "./components/DataTable.vue";
import Card from "./components/Card.vue";
import CardGrid from "./components/CardGrid.vue";
import { ref } from "vue";

// Datos para DataTable
const columns = [
  { key: "id", header: "ID" },
  { key: "name", header: "NOMBRE" },
  { key: "email", header: "EMAIL" },
];

const rows = ref([
  { id: 1, name: "Juan Pérez", email: "juan@example.com" },
  { id: 2, name: "Ana Gómez", email: "ana@example.com" },
  { id: 3, name: "Luis Torres", email: "luis@example.com" },
  { id: 4, name: "María López", email: "maria@example.com" },
  { id: 5, name: "Carlos Ruiz", email: "carlos@example.com" },
  { id: 6, name: "Sofía Díaz", email: "sofia@example.com" },
]);

// Datos para CardGrid
const cardItems = ref([
  {
    id: 1,
    name: "Ana García",
    email: "ana.garcia@empresa.com",
    position: "Desarrolladora Frontend",
    department: "Tecnología",
    phone: "+57 300 123 4567",
    status: "Activo",
  },
  {
    id: 2,
    name: "Carlos Rodríguez",
    email: "carlos.rodriguez@empresa.com",
    position: "Backend Developer",
    department: "Tecnología",
    phone: "+57 301 234 5678",
    status: "Activo",
  },
  {
    id: 3,
    name: "María Fernández",
    email: "maria.fernandez@empresa.com",
    position: "Diseñadora UX",
    department: "Diseño",
    phone: "+57 302 345 6789",
    status: "Inactivo",
  },
  {
    id: 4,
    name: "Juan Martínez",
    email: "juan.martinez@empresa.com",
    position: "Project Manager",
    department: "Gestión",
    phone: "+57 303 456 7890",
    status: "Activo",
  },
  {
    id: 5,
    name: "Laura Sánchez",
    email: "laura.sanchez@empresa.com",
    position: "QA Tester",
    department: "Calidad",
    phone: "+57 304 567 8901",
    status: "Activo",
  },
  {
    id: 6,
    name: "David López",
    email: "david.lopez@empresa.com",
    position: "DevOps Engineer",
    department: "Infraestructura",
    phone: "+57 305 678 9012",
    status: "Activo",
  },
  {
    id: 7,
    name: "Carmen Ruiz",
    email: "carmen.ruiz@empresa.com",
    position: "Business Analyst",
    department: "Negocio",
    phone: "+57 306 789 0123",
    status: "Inactivo",
  },
  {
    id: 8,
    name: "Roberto Silva",
    email: "roberto.silva@empresa.com",
    position: "Scrum Master",
    department: "Gestión",
    phone: "+57 307 890 1234",
    status: "Activo",
  },
]);

// Funciones
function onAddClick() {
  alert("Agregar nuevo registro");
}

function onRowClick(row) {
  alert(`Fila seleccionada: ${row.name}`);
}

function filterEmployees(employee, filter) {
  const searchTerm = filter.toLowerCase();
  return (
    employee.name.toLowerCase().includes(searchTerm) ||
    employee.position.toLowerCase().includes(searchTerm) ||
    employee.department.toLowerCase().includes(searchTerm) ||
    employee.email.toLowerCase().includes(searchTerm)
  );
}

function viewEmployee(employee) {
  alert(
    `Ver perfil de ${employee.name}\nPosición: ${employee.position}\nDepartamento: ${employee.department}`
  );
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #104274;
  margin-top: 60px;
}
</style>
