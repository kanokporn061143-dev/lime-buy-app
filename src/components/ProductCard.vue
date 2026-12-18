<template>
  <article class="card">
    <div class="image-box">
      <img v-if="props.image" :src="props.image" :alt="props.title" />
    </div>
    
    <div class="card-body">
      <h3 class="title">{{ props.title }}</h3>
      <p class="price">ราคารับซื้อ <span class="price-num">{{ props.price }}</span> บาท</p>

      <!-- ลิงก์ไปหน้ารายละเอียดของสินค้าชิ้นนี้ เช่น /product/2 -->
      <router-link :to="'/product/' + props.id" class="detail-link">ดูรายละเอียด</router-link>

      <p class="desc">{{ props.desc }}</p>
      
      <div class="btn-group">
        <!-- ส่งทั้งออบเจกต์ (มีราคา) ขึ้นไปให้พ่อ -->
        <button class="btn btn-add" @click="emit('add', { id: props.id, title: props.title, price: props.price })">
          🛒 เพิ่มลงตะกร้า
        </button>
        <button class="btn btn-fav" @click="emit('favorite', props.title)">
          ❤️ ถูกใจ
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  id: { type: Number, required: true },
  title: { type: String, required: true },
  price: { type: Number, default: 0 },
  image: { type: String, default: '' },
  desc: { type: String, default: 'ไม่มีรายละเอียด' }
});

const emit = defineEmits(['add', 'favorite']);
</script>

<style scoped>
.card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
  padding: 12px;
  display: flex;
  flex-direction: column;
  text-align: center;
  box-sizing: border-box;
}

.image-box {
  width: 100%;
  height: 180px;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f1f5f9;
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  margin: 0 0 4px 0;
  font-size: 1.15rem;
  color: #1e293b;
  font-weight: 700;
}

.price {
  margin: 0 0 2px 0;
  font-size: 0.95rem;
  color: #475569;
}

.price-num {
  color: #16a34a;
  font-weight: bold;
}

.detail-link {
  display: inline-block;
  margin: 6px 0;
  font-size: 0.85rem;
  color: #0e8c7b;
  text-decoration: none;
  font-weight: 600;
}

.detail-link:hover {
  text-decoration: underline;
}

.desc {
  margin: 0 0 12px 0;
  font-size: 0.82rem;
  color: #94a3b8;
}

.btn-group {
  display: flex;
  gap: 8px;
  width: 100%;
}

.btn {
  flex: 1;
  padding: 9px 4px;
  border: none;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.9;
}

.btn-add {
  background-color: #16a34a;
  color: white;
}

.btn-fav {
  background-color: #ffe4e6;
  color: #e11d48;
}
</style>