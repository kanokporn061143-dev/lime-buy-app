<template>
  <section class="admin-container">
    <!-- แถบหัวข้อหลังบ้าน -->
    <div class="page-header">
      <h2>⚙️ หลังบ้าน (จัดการระบบมะกรูดชุมชน)</h2>
    </div>

    <!-- การ์ดเนื้อหาหลัก -->
    <div class="admin-card">
      <!-- กล่องสรุปสถิติ -->
      <div class="stats-box">
        <div class="stat-item">
          <span class="stat-icon">🍃</span>
          <span class="stat-text">จำนวนสินค้าในร้าน: <strong>{{ products.length }} รายการ</strong></span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">🛒</span>
          <span class="stat-text">ยอดสุทธิในตะกร้า: <strong>{{ netTotal }} บาท</strong></span>
        </div>
      </div>

      <!-- ฟอร์มเพิ่ม/แก้ไขรายการสินค้า -->
      <div class="form-section">
        <h3 class="form-title">
          {{ editingId ? '✏️ แก้ไขรายการสินค้า' : '➕ เพิ่มรายการสินค้าใหม่' }}
        </h3>

        <form @submit.prevent="saveProduct" class="product-form">
          <!-- ช่องกรอกที่ 1: ชื่อสินค้า -->
          <div class="form-group">
            <label for="p-title">ชื่อสินค้ามะกรูด</label>
            <input 
              id="p-title" 
              v-model.trim="form.title" 
              type="text" 
              placeholder="เช่น มะกรูดคัดเกรด, น้ำมะกรูดสกัด" 
              required 
              style="background-color: #ffffff !important; color: #1e293b !important; border: 1.5px solid #cbd5e1 !important;"
            />
          </div>

          <!-- ช่องกรอกที่ 2: ราคา -->
          <div class="form-group">
            <label for="p-price">ราคารับซื้อ/ขาย (บาท)</label>
            <input 
              id="p-price" 
              v-model.number="form.price" 
              type="number" 
              min="0" 
              placeholder="0" 
              required 
              style="background-color: #ffffff !important; color: #1e293b !important; border: 1.5px solid #cbd5e1 !important;"
            />
          </div>

          <!-- ช่องกรอกที่ 3: ลิงก์รูปภาพ -->
          <div class="form-group">
            <label for="p-image">ลิงก์รูปภาพ (ไม่บังคับ)</label>
            <input 
              id="p-image" 
              v-model.trim="form.image" 
              type="url" 
              placeholder="https://..." 
              style="background-color: #ffffff !important; color: #1e293b !important; border: 1.5px solid #cbd5e1 !important;"
            />
          </div>

          <!-- ปุ่มกดบันทึกสินค้า -->
          <div class="form-actions">
            <button type="submit" :disabled="saving" class="btn-save">
              💾 {{ saving ? 'กำลังบันทึก...' : (editingId ? 'อัปเดตสินค้า' : 'บันทึกสินค้า') }}
            </button>
            <button v-if="editingId" type="button" @click="cancelEdit" class="btn-cancel">
              ❌ ยกเลิก
            </button>
          </div>
        </form>
      </div>

      <!-- ข้อความแจ้งเตือนสถานะ -->
      <p v-if="adminMsg" role="status" aria-live="polite" class="admin-alert">{{ adminMsg }}</p>

      <!-- ตารางจัดการสินค้า -->
      <div class="table-section">
        <h3 class="table-title">📦 จัดการสินค้าในร้าน</h3>
        <table class="product-table">
          <caption>สินค้าทั้งหมด {{ products.length }} รายการ</caption>
          <thead>
            <tr>
              <th scope="col">ชื่อสินค้า</th>
              <th scope="col">ราคา</th>
              <th scope="col">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in products" :key="p.id">
              <td>{{ p.title }}</td>
              <td>{{ p.price }} บาท</td>
              <td class="action-buttons">
                <!-- ปุ่มปรับราคา +10 / -10 -->
                <button 
                  @click="changePrice(p, 10)" 
                  :aria-label="'เพิ่มราคา ' + p.title + ' 10 บาท'"
                  class="btn-sm btn-plus"
                >+10</button>
                <button 
                  @click="changePrice(p, -10)" 
                  :disabled="p.price < 10" 
                  :aria-label="'ลดราคา ' + p.title + ' 10 บาท'"
                  class="btn-sm btn-minus"
                >-10</button>

                <!-- ปุ่มตั้งราคาพิมพ์เอง -->
                <button 
                  @click="setPrice(p)" 
                  :aria-label="'ตั้งราคา ' + p.title"
                  class="btn-sm btn-edit"
                >✏️ ตั้งราคา</button>

                <!-- ปุ่มลบสินค้า -->
                <button 
                  @click="removeProduct(p)" 
                  :aria-label="'ลบ ' + p.title"
                  class="btn-sm btn-delete"
                >🗑️ ลบ</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { products, netTotal, addProduct, updatePrice, deleteProduct } from '../store.js';

const form = reactive({
  title: '',
  price: 0,
  image: ''
});

const editingId = ref(null);
const saving = ref(false);
const adminMsg = ref('');

async function saveProduct() {
  saving.value = true;
  adminMsg.value = '';
  
  try {
    if (editingId.value) {
      const idx = products.value ? products.value.findIndex(p => p.id === editingId.value) : -1;
      if (idx !== -1) {
        products.value[idx] = { ...products.value[idx], ...form };
      }
      adminMsg.value = '✅ อัปเดตข้อมูลสินค้าเรียบร้อย!';
    } else {
      await addProduct({ ...form });
      adminMsg.value = '✅ เพิ่มรายการสินค้าใหม่สำเร็จ!';
    }
    resetForm();
  } catch (err) {
    adminMsg.value = '⚠️ เกิดข้อผิดพลาด: ' + (err.message || 'ไม่สามารถบันทึกได้');
  } finally {
    saving.value = false;
  }
}

async function changePrice(p, step) {
  const newPrice = p.price + step;
  const problem = await updatePrice(p.id, newPrice);
  adminMsg.value = problem ? '❌ แก้ไขไม่สำเร็จ: ' + problem : `✅ ${p.title} ราคาใหม่ ${newPrice} บาท`;
}

// ฟังก์ชันตั้งราคาแบบพิมพ์เอง
async function setPrice(p) {
  const text = prompt(`ราคาใหม่ของ ${p.title} (บาท)`, p.price);
  if (text === null) return; // กด Cancel ให้จบฟังก์ชัน
  
  const newPrice = Number(text);
  if (text.trim() === '' || !Number.isInteger(newPrice) || newPrice < 0) {
    adminMsg.value = '❌ ราคาต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป';
    return;
  }

  const problem = await updatePrice(p.id, newPrice);
  adminMsg.value = problem ? '❌ แก้ไขไม่สำเร็จ: ' + problem : `✅ ${p.title} ราคาใหม่ ${newPrice} บาท`;
}

async function removeProduct(p) {
  if (!confirm(`ลบ "${p.title}" ออกจากร้านจริงไหม?`)) return;
  const problem = await deleteProduct(p.id);
  adminMsg.value = problem ? '❌ ลบไม่สำเร็จ: ' + problem : `🗑️ ลบ ${p.title} แล้ว`;
}

function cancelEdit() {
  resetForm();
}

function resetForm() {
  editingId.value = null;
  form.title = '';
  form.price = 0;
  form.image = '';
}
</script>

<style scoped>
.admin-container {
  max-width: 540px;
  margin: 0 auto;
  padding: 10px 0;
}

/* แถบหัวข้อพาสเทล */
.page-header {
  background-color: #f2fbf7 !important;
  border: 1.5px solid #a7f3d0 !important;
  border-radius: 14px !important;
  padding: 14px 20px !important;
  text-align: center !important;
  margin-bottom: 20px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03) !important;
}

.page-header h2 {
  margin: 0 !important;
  font-size: 1.2rem !important;
  font-weight: 700 !important;
  color: #0e8c7b !important;
}

/* การ์ดขาวหลัก */
.admin-card {
  background: #ffffff !important;
  border-radius: 20px !important;
  padding: 24px 20px !important;
  border: 1px solid #f1f5f9 !important;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04) !important;
}

/* กล่องสถิติ */
.stats-box {
  background-color: #fafdfb !important;
  border: 1.5px solid #e6f7f0 !important;
  border-radius: 14px !important;
  padding: 14px 16px !important;
  margin-bottom: 22px !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 10px !important;
}

.stat-item {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 8px !important;
  font-size: 0.92rem !important;
  color: #334155 !important;
}

.stat-text strong {
  color: #0e8c7b !important;
  font-weight: 700 !important;
}

.form-title {
  font-size: 1.05rem !important;
  color: #0e8c7b !important;
  text-align: center !important;
  margin: 0 0 18px 0 !important;
  font-weight: 700 !important;
}

.product-form {
  display: flex !important;
  flex-direction: column !important;
  gap: 16px !important;
}

.form-group {
  display: flex !important;
  flex-direction: column !important;
  gap: 6px !important;
  text-align: left !important;
}

.form-group label {
  font-size: 0.88rem !important;
  font-weight: 600 !important;
  color: #334155 !important;
}

/* บังคับสไตล์พื้นฐานของ Input */
.form-group input {
  width: 100% !important;
  box-sizing: border-box !important;
  padding: 12px 14px !important;
  border-radius: 12px !important;
  font-size: 0.95rem !important;
  outline: none !important;
}

.form-group input::placeholder {
  color: #94a3b8 !important;
}

/* ป้องกันระบบ Autofill เบราว์เซอร์เปลี่ยนสีเป็นสีเทาดำ */
.form-group input:-webkit-autofill,
.form-group input:-webkit-autofill:hover,
.form-group input:-webkit-autofill:focus,
.form-group input:-webkit-autofill:active {
  -webkit-text-fill-color: #1e293b !important;
  -webkit-box-shadow: 0 0 0px 1000px #ffffff inset !important;
  box-shadow: 0 0 0px 1000px #ffffff inset !important;
}

.form-actions {
  display: flex !important;
  gap: 10px !important;
  margin-top: 6px !important;
}

.btn-save {
  width: 100% !important;
  background-color: #f2fbf7 !important;
  color: #0e8c7b !important;
  border: 1.5px solid #a7f3d0 !important;
  padding: 12px !important;
  border-radius: 12px !important;
  font-size: 0.95rem !important;
  font-weight: 700 !important;
  cursor: pointer !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 6px !important;
}

.btn-save:hover:not(:disabled) {
  background-color: #e6f7f0 !important;
  border-color: #0e8c7b !important;
}

.btn-cancel {
  background-color: #fff1f2 !important;
  color: #e11d48 !important;
  border: 1px solid #fecdd3 !important;
  padding: 12px 18px !important;
  border-radius: 12px !important;
  font-size: 0.92rem !important;
  font-weight: 700 !important;
  cursor: pointer !important;
}

.admin-alert {
  margin-top: 18px !important;
  padding: 10px 14px !important;
  background-color: #f0fdf4 !important;
  color: #166534 !important;
  border: 1px solid #bbf7d0 !important;
  border-radius: 10px !important;
  font-size: 0.88rem !important;
  font-weight: 600 !important;
  text-align: center !important;
}

/* สไตล์ตารางจัดการสินค้า */
.table-section {
  margin-top: 28px !important;
  padding-top: 20px !important;
  border-top: 1px dashed #e2e8f0 !important;
}

.table-title {
  font-size: 1.05rem !important;
  color: #0e8c7b !important;
  text-align: center !important;
  margin: 0 0 12px 0 !important;
  font-weight: 700 !important;
}

.product-table {
  width: 100% !important;
  border-collapse: collapse !important;
  margin-top: 8px !important;
  font-size: 0.88rem !important;
}

.product-table caption {
  caption-side: top !important;
  text-align: right !important;
  font-size: 0.8rem !important;
  color: #64748b !important;
  margin-bottom: 8px !important;
}

.product-table th {
  background-color: #f2fbf7 !important;
  color: #0e8c7b !important;
  padding: 10px 8px !important;
  text-align: left !important;
  font-weight: 700 !important;
  border-bottom: 1.5px solid #a7f3d0 !important;
}

.product-table td {
  padding: 10px 8px !important;
  border-bottom: 1px solid #f1f5f9 !important;
  color: #334155 !important;
  vertical-align: middle !important;
}

.action-buttons {
  display: flex !important;
  gap: 4px !important;
  align-items: center !important;
  flex-wrap: wrap !important;
}

.btn-sm {
  padding: 4px 8px !important;
  border-radius: 6px !important;
  font-size: 0.78rem !important;
  font-weight: 700 !important;
  cursor: pointer !important;
  border: 1px solid transparent !important;
  transition: all 0.15s ease !important;
  white-space: nowrap !important;
}

.btn-plus {
  background-color: #f2fbf7 !important;
  color: #0e8c7b !important;
  border-color: #a7f3d0 !important;
}

.btn-plus:hover {
  background-color: #e6f7f0 !important;
}

.btn-minus {
  background-color: #f8fafc !important;
  color: #475569 !important;
  border-color: #cbd5e1 !important;
}

.btn-minus:hover:not(:disabled) {
  background-color: #f1f5f9 !important;
}

.btn-minus:disabled {
  opacity: 0.4 !important;
  cursor: not-allowed !important;
}

.btn-edit {
  background-color: #f0fdf4 !important;
  color: #15803d !important;
  border-color: #bbf7d0 !important;
}

.btn-edit:hover {
  background-color: #dcfce7 !important;
}

.btn-delete {
  background-color: #fff1f2 !important;
  color: #e11d48 !important;
  border-color: #fecdd3 !important;
}

.btn-delete:hover {
  background-color: #ffe4e6 !important;
}
</style>