<template>
  <div class="detail-container">
    <!-- 1) ยังโหลดไม่เสร็จ -> แสดงข้อความกำลังโหลด (ป้องกันขึ้น "ไม่พบสินค้า" แวบแรก) -->
    <p v-if="loading" role="status">⏳ กำลังโหลดสินค้า...</p>

    <!-- 2) โหลดเสร็จแล้ว และพบข้อมูลสินค้า -->
    <section v-else-if="product" class="detail-card">
      <h2>{{ product.title }}</h2>
      <div class="img-box">
        <img v-if="product.image" :src="product.image" :alt="product.title" />
      </div>
      <p class="price">ราคารับซื้อ <span>{{ product.price }}</span> บาท</p>
      <p class="desc">{{ product.desc || 'ไม่มีรายละเอียดเพิ่มเติม' }}</p>
      
      <button class="btn-buy" @click="buyNow">🛍️ ซื้อเลย</button>
      
      <div class="back-box">
        <router-link to="/products" class="back-link">← กลับรายการสินค้า</router-link>
      </div>
    </section>

    <!-- 3) โหลดเสร็จแล้ว แต่ค้นหาสินค้าไม่พบจริงๆ เช่น /product/99 -->
    <section v-else class="not-found">
      <h2>ไม่พบสินค้ารหัส {{ route.params.id }}</h2>
      <router-link to="/products" class="back-link">← กลับรายการสินค้า</router-link>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
// นำเข้า loading จาก store.js ร่วมด้วย
import { products, addToCart, loading } from '../store.js';

const route = useRoute();   // ดึงข้อมูล ID จาก URL (params)
const router = useRouter(); // สั่งเปลี่ยนหน้า

// ค้นหาข้อมูลสินค้าตรงกับ ID ใน URL (แปลง route.params.id เป็น Number)
const product = computed(() => {
  const list = products.value || products;
  return list.find((p) => p.id === Number(route.params.id));
});

function buyNow() {
  const p = product.value;
  if (p) {
    addToCart({ id: p.id, title: p.title, price: p.price });
    router.push('/cart'); // เพิ่มลงตะกร้าแล้วพาไปหน้า /cart ทันที
  }
}
</script>

<style scoped>
.detail-container {
  max-width: 500px;
  margin: 20px auto;
  padding: 0 16px;
}

.detail-card, .not-found {
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.img-box {
  width: 100%;
  height: 220px;
  border-radius: 12px;
  overflow: hidden;
  margin: 12px 0;
  background-color: #f1f5f9;
}

.img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.price {
  font-size: 1.1rem;
  color: #475569;
}

.price span {
  color: #16a34a;
  font-weight: bold;
}

.desc {
  color: #64748b;
  font-size: 0.9rem;
  margin: 12px 0 20px 0;
}

.btn-buy {
  background-color: #16a34a;
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: bold;
  cursor: pointer;
}

.back-box {
  margin-top: 16px;
}

.back-link {
  color: #0e8c7b;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
}

.back-link:hover {
  text-decoration: underline;
}
</style>