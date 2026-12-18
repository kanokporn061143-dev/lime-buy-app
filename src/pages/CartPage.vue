<template>
  <section class="cart-container">
    <!-- แถบหัวข้อตะกร้าสินค้า - ใช้สีพาสเทลเดียวกับหน้าหลัก -->
    <div class="page-header">
      <h2>🛒 ตะกร้าสินค้าของฉัน</h2>
    </div>

    <!-- กล่องเนื้อหาตะกร้าสินค้า -->
    <div class="cart-card">
      <!-- แสดงเมื่อไม่มีสินค้าในตะกร้า -->
      <div v-if="cart.length === 0" class="empty-cart">
        <span class="empty-icon">🍃</span>
        <p>ยังไม่มีสินค้าในตะกร้า</p>
      </div>

      <!-- แสดงรายการสินค้าในตะกร้า -->
      <div v-else class="cart-items">
        <div v-for="(item, index) in cart" :key="index" class="cart-item">
          <div class="item-info">
            <span class="item-name">{{ item.title }}</span>
            <span class="item-price">{{ item.price }} บาท</span>
          </div>
        </div>
      </div>

      <!-- ส่วนสรุปยอดเงินและความคืบหน้าส่งฟรี -->
      <div class="summary-section">
        <p class="sub-summary">
          ยอดรวม <strong>{{ totalPrice }}</strong> บาท · ค่าส่ง <strong>{{ shippingFee }}</strong> บาท
          <span v-if="discount > 0"> · ส่วนลด <strong>-{{ discount }}</strong> บาท</span>
        </p>

        <h3 class="net-total">
          ยอดสุทธิ <span>{{ netTotal }}</span> บาท
        </h3>

        <!-- ส่วนแถบความคืบหน้าส่งฟรี (Progress Bar) -->
        <div class="free-shipping-box">
          <p class="progress-text">ความคืบหน้าส่งฟรี <strong>{{ progress }}%</strong></p>
          
          <div class="progress-track" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-fill" :style="{ width: progress + '%' }"></div>
          </div>

          <p v-if="remaining > 0" class="remaining-text">
            ซื้ออีก <strong class="highlight">{{ remaining }}</strong> บาท ส่งฟรี!
          </p>
          <p v-else class="free-badge">
            🎉 คุณได้รับสิทธิ์ส่งฟรีทันที!
          </p>
        </div>
      </div>

      <!-- ปุ่มการทำงานด้านล่าง -->
      <div class="cart-actions">
        <router-link to="/products" class="btn-continue">
          ← เลือกซื้อต่อ
        </router-link>
        <button @click="clearCart" :disabled="cart.length === 0" class="btn-clear">
          🗑️ ล้างตะกร้า
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  cart, 
  totalPrice, 
  shippingFee, 
  discount, 
  netTotal, 
  progress, 
  remaining, 
  clearCart 
} from '../store.js';
</script>

<style scoped>
.cart-container {
  max-width: 520px;
  margin: 0 auto;
  padding: 10px 0;
}

/* แถบหัวข้อ - เปลี่ยนจากสีเขียวทึบติดการ์ด เป็นกล่องเขียวพาสเทลสบายตา */
.page-header {
  background-color: #f2fbf7;
  border: 1.5px solid #a7f3d0;
  border-radius: 14px;
  padding: 14px 20px;
  text-align: center;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
}

.page-header h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0e8c7b;
}

/* การ์ดตะกร้าสินค้า */
.cart-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 24px 20px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
}

/* สถานะตะกร้าว่าง */
.empty-cart {
  text-align: center;
  padding: 24px 0 16px 0;
  color: #64748b;
}

.empty-icon {
  font-size: 2.2rem;
  display: block;
  margin-bottom: 8px;
}

.empty-cart p {
  margin: 0;
  font-size: 1rem;
  font-weight: 500;
}

/* รายการสินค้าในตะกร้า */
.cart-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px dashed #e2e8f0;
}

.cart-item {
  padding: 10px 14px;
  background-color: #f8fafc;
  border-radius: 10px;
}

.item-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.95rem;
}

.item-name {
  font-weight: 600;
  color: #1e293b;
}

.item-price {
  color: #0e8c7b;
  font-weight: 700;
}

/* ส่วนสรุปราคา */
.summary-section {
  text-align: center;
  margin-top: 10px;
}

.sub-summary {
  font-size: 0.9rem;
  color: #64748b;
  margin-bottom: 8px;
}

.net-total {
  font-size: 1.2rem;
  color: #1e293b;
  margin: 0 0 20px 0;
  font-weight: 700;
}

.net-total span {
  color: #0e8c7b;
  font-size: 1.4rem;
}

/* กล่องความคืบหน้าส่งฟรี */
.free-shipping-box {
  background-color: #fafdfb;
  border: 1px solid #f0fdf4;
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 20px;
}

.progress-text {
  font-size: 0.88rem;
  color: #475569;
  margin: 0 0 10px 0;
}

.progress-track {
  width: 100%;
  height: 12px;
  background-color: #e2e8f0;
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 12px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #34d399, #0e8c7b);
  border-radius: 20px;
  transition: width 0.4s ease;
}

.remaining-text {
  font-size: 0.92rem;
  color: #0e8c7b;
  margin: 0;
  font-weight: 600;
}

.highlight {
  color: #16a34a;
  font-size: 1.05rem;
}

.free-badge {
  color: #15803d;
  font-weight: 700;
  margin: 0;
  font-size: 0.92rem;
}

/* ปุ่มการทำงานด้านล่าง */
.cart-actions {
  display: flex;
  gap: 12px;
}

.btn-continue {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f2fbf7;
  color: #0e8c7b;
  border: 1.5px solid #a7f3d0;
  padding: 12px;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-continue:hover {
  background-color: #e6f7f0;
  border-color: #0e8c7b;
  transform: translateY(-1px);
}

.btn-clear {
  flex: 1;
  background-color: #fff1f2;
  color: #e11d48;
  border: 1px solid #fecdd3;
  padding: 12px;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-clear:hover:not(:disabled) {
  background-color: #ffe4e6;
  transform: translateY(-1px);
}

.btn-clear:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
</style>