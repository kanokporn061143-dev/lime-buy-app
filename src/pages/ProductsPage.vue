<template>
  <section class="products-container">
    <!-- แถบหัวข้อรายการสินค้า -->
    <div class="page-header">
      <h2>🍃 รายการสินค้ามะกรูด</h2>
    </div>

    <!-- สถานะกำลังโหลด -->
    <div v-if="loading" class="loading-state" role="status">
      <p>⏳ กำลังโหลดรายการสินค้า...</p>
    </div>

    <!-- สถานะเกิดข้อผิดพลาด -->
    <div v-else-if="errorMsg" class="error-state" role="alert">
      <p>⚠️ {{ errorMsg }}</p>
      <button @click="loadProducts" class="btn-retry">🔄 ลองใหม่อีกครั้ง</button>
    </div>

    <!-- แสดงรายการสินค้า -->
    <div v-else class="product-grid">
      <div v-for="item in products" :key="item.id" class="product-card">
        <!-- กรอบรูปสี่เหลี่ยมจัตุรัสขอบมน -->
        <div class="image-wrapper">
          <img :src="item.image || 'https://via.placeholder.com/300x300?text=มะกรูดชุมชน'" :alt="item.title" />
        </div>

        <div class="product-info">
          <h3>{{ item.title }}</h3>
          <p class="price">ราคารับซื้อ <span>{{ item.price }}</span> บาท</p>          
          <router-link :to="'/product/' + item.id" class="detail-link">
            ดูรายละเอียด
          </router-link>
        </div>

        <div class="card-actions">
          <button @click="addToCart(item)" class="btn-add-cart">
            🛒 เพิ่มลงตะกร้า
          </button>
          <button class="btn-fav" aria-label="ถูกใจ">
            ❤️ ถูกใจ
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { products, loading, errorMsg, loadProducts, addToCart } from '../store.js';
</script>

<style scoped>
.products-container {
  max-width: 520px;
  margin: 0 auto;
  padding: 10px 0;
}

/* แถบหัวข้อรายการสินค้า */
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

/* สถานะกำลังโหลด / ข้อผิดพลาด */
.loading-state, .error-state {
  text-align: center;
  padding: 30px 16px;
  background: #ffffff;
  border-radius: 16px;
  color: #475569;
  border: 1px solid #f1f5f9;
}

.btn-retry {
  margin-top: 10px;
  padding: 8px 16px;
  background-color: #f2fbf7;
  color: #0e8c7b;
  border: 1px solid #a7f3d0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

/* การ์ดรายการสินค้า */
.product-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.product-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 20px 16px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* ปรับกรอบรูปเป็นทรงสี่เหลี่ยมจัตุรัสขอบมนอยู่ตรงกลาง */
.image-wrapper {
  width: 100%;
  max-width: 240px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
  border-radius: 16px;
  overflow: hidden;
  background-color: #f8fafc;
  border: 1px solid #f1f5f9;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-info {
  text-align: center;
}

.product-info h3 {
  margin: 0 0 6px 0;
  font-size: 1.15rem;
  color: #1e293b;
  font-weight: 700;
}

.price {
  margin: 0 0 8px 0;
  font-size: 0.92rem;
  color: #64748b;
}

.price span {
  color: #0e8c7b;
  font-weight: 700;
  font-size: 1.1rem;
}

.detail-link {
  display: inline-block;
  font-size: 0.85rem;
  color: #0e8c7b;
  text-decoration: none;
  font-weight: 600;
}

.detail-link:hover {
  text-decoration: underline;
}

/* ปุ่มการทำงาน */
.card-actions {
  display: flex;
  gap: 10px;
  margin-top: 2px;
}

.btn-add-cart {
  flex: 2;
  background-color: #f2fbf7;
  color: #0e8c7b;
  border: 1.5px solid #a7f3d0;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.btn-add-cart:hover {
  background-color: #e6f7f0;
  border-color: #0e8c7b;
  color: #0b7365;
  transform: translateY(-1px);
}

.btn-add-cart:active {
  transform: translateY(0);
}

.btn-fav {
  flex: 1;
  background-color: #fff1f2;
  color: #e11d48;
  border: 1px solid #fecdd3;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-fav:hover {
  background-color: #ffe4e6;
}
</style>