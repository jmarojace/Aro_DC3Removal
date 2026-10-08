<script setup>
import { computed, reactive, ref } from "vue";

const items = ref([
  { id: 1, productName: "Milk", price: 40, quantityInStock: 20 },
  { id: 2, productName: "Bread", price: 25, quantityInStock: 35 },
]);

const formMode = ref("create"); // create | edit
const currentId = ref(null);

const form = reactive({
  productName: "",
  price: "",
  quantityInStock: "",
});

const searchQuery = ref("");
const error = ref("");

const nextId = computed(() => {
  if (items.value.length === 0) return 1;
  return Math.max(...items.value.map(i => i.id)) + 1;
});

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return items.value;
  return items.value.filter(i => i.productName.toLowerCase().includes(q));
});

const totalInventoryValue = computed(() => {
  return filteredItems.value.reduce((sum, i) => {
    return sum + Number(i.price) * Number(i.quantityInStock);
  }, 0);
});

function resetForm() {
  form.productName = "";
  form.price = "";
  form.quantityInStock = "";
  error.value = "";
  currentId.value = null;
  formMode.value = "create";
}

function validate() {
  const name = form.productName.trim();
  const price = Number(form.price);
  const qty = Number(form.quantityInStock);

  if (!name) return "Product name is required.";
  if (!Number.isFinite(price) || price < 0) return "Price must be a valid number (>= 0).";
  if (!Number.isFinite(qty) || qty < 0) return "Quantity must be a valid number (>= 0).";
  return null;
}

function createItem() {
  const msg = validate();
  if (msg) {
    error.value = msg;
    return;
  }

  items.value.push({
    id: nextId.value,
    productName: form.productName.trim(),
    price: Number(form.price),
    quantityInStock: Number(form.quantityInStock),
  });

  resetForm();
}

function editItem(item) {
  formMode.value = "edit";
  currentId.value = item.id;

  form.productName = item.productName;
  form.price = item.price;
  form.quantityInStock = item.quantityInStock;

  error.value = "";
}

function updateItem() {
  const msg = validate();
  if (msg) {
    error.value = msg;
    return;
  }

  const idx = items.value.findIndex(i => i.id === currentId.value);
  if (idx === -1) {
    error.value = "Item not found.";
    return;
  }

  items.value[idx] = {
    ...items.value[idx],
    productName: form.productName.trim(),
    price: Number(form.price),
    quantityInStock: Number(form.quantityInStock),
  };

  resetForm();
}

function deleteItem(id) {
  const idx = items.value.findIndex(i => i.id === id);
  if (idx === -1) return;

  items.value.splice(idx, 1);

  if (formMode.value === "edit" && currentId.value === id) {
    resetForm();
  }
}
</script>

<template>
  <div style="max-width: 980px; margin: 24px auto; padding: 16px;">
    <h1>Mini Store Inventory System</h1>

    <div style="display:flex; gap:16px; flex-wrap:wrap;">
      <!-- FORM -->
      <div style="flex: 1 1 360px; border: 1px solid #ddd; padding: 16px; border-radius: 10px;">
        <h2>{{ formMode === 'create' ? 'Add Inventory Item' : 'Edit Inventory Item' }}</h2>

        <div style="margin-bottom: 10px;">
          <label>Product Name</label>
          <input
            v-model="form.productName"
            type="text"
            placeholder="e.g., Soap"
            style="width:100%; padding:8px;"
          />
        </div>

        <div style="margin-bottom: 10px;">
          <label>Price</label>
          <input
            v-model="form.price"
            type="number"
            min="0"
            step="1"
            placeholder="e.g., 50"
            style="width:100%; padding:8px;"
          />
        </div>

        <div style="margin-bottom: 10px;">
          <label>Quantity In Stock</label>
          <input
            v-model="form.quantityInStock"
            type="number"
            min="0"
            step="1"
            placeholder="e.g., 10"
            style="width:100%; padding:8px;"
          />
        </div>

        <div v-if="error" style="color: red; margin-bottom: 10px;">
          {{ error }}
        </div>

        <button
          v-if="formMode === 'create'"
          @click="createItem"
          style="padding:10px 14px; margin-right: 8px;"
        >
          Create
        </button>

        <button
          v-else
          @click="updateItem"
          style="padding:10px 14px; margin-right: 8px;"
        >
          Update
        </button>

        <button @click="resetForm" style="padding:10px 14px;">
          Cancel
        </button>
      </div>

      <!-- TABLE -->
      <div style="flex: 1 1 560px; border: 1px solid #ddd; padding: 16px; border-radius: 10px;">
        <h2>Inventory List</h2>

        <div style="display:flex; gap:10px; margin-bottom: 12px; flex-wrap:wrap;">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search product name..."
            style="flex: 1; padding:8px; min-width: 240px;"
          />

          <div style="padding: 8px 12px; border:1px solid #eee; border-radius: 8px;">
            Total Inventory Value:
            <b>{{ totalInventoryValue }}</b>
          </div>
        </div>

        <table style="width:100%; border-collapse: collapse;">
          <thead>
            <tr>
              <th style="text-align:left; border-bottom:1px solid #eee; padding:8px;">ID</th>
              <th style="text-align:left; border-bottom:1px solid #eee; padding:8px;">Product</th>
              <th style="text-align:left; border-bottom:1px solid #eee; padding:8px;">Price</th>
              <th style="text-align:left; border-bottom:1px solid #eee; padding:8px;">Qty</th>
              <th style="text-align:left; border-bottom:1px solid #eee; padding:8px;">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in filteredItems" :key="item.id">
              <td style="padding:8px; border-bottom:1px solid #fafafa;">{{ item.id }}</td>
              <td style="padding:8px; border-bottom:1px solid #fafafa;">{{ item.productName }}</td>
              <td style="padding:8px; border-bottom:1px solid #fafafa;">{{ item.price }}</td>
              <td style="padding:8px; border-bottom:1px solid #fafafa;">{{ item.quantityInStock }}</td>
              <td style="padding:8px; border-bottom:1px solid #fafafa;">
                <button @click="editItem(item)" style="padding:6px 10px; margin-right: 8px;">
                  Edit
                </button>
                <button
                  @click="deleteItem(item.id)"
                  style="padding:6px 10px; background:#e74c3c; color:white; border:none;"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <p v-if="filteredItems.length === 0" style="margin-top: 12px; color:#666;">
          No inventory items found.
        </p>
      </div>
    </div>
  </div>
</template>