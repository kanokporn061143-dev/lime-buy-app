<template>
  <section class="home-container">
    <div class="hero-card">
      <div class="icon-badge">🍃</div>
      <h1 class="hero-title">จุดรับซื้อมะกรูดชุมชน</h1>
      <p class="description">
        รับซื้อและจำหน่ายผลมะกรูด ใบมะกรูด และผิวมะกรูดคัดพิเศษ<br />
        สดใหม่คุณภาพดีจากสวนในชุมชน
      </p>

      <router-link to="/products" class="btn-primary">
        ดูสินค้าทั้งหมด →
      </router-link>

      <!-- 🧪 ชั่วคราว: ทดสอบ RLS - ลบออกหลังทดสอบเสร็จ -->
      <div class="test-rls-container">
        <p>
          <button type="button" @click="tryInsert" class="btn-test">
            🧪 ทดสอบเพิ่มสินค้าโดยไม่ผ่านหลังบ้าน
          </button>
        </p>
        <p v-if="testMsg" role="status" class="test-msg">{{ testMsg }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { addProduct } from '../store.js';

const testMsg = ref('');

async function tryInsert() {
  const problem = await addProduct({ title: 'ทดสอบ RLS', price: 1 });
  testMsg.value = problem
    ? '🛡️ ฐานข้อมูลปฏิเสธ: ' + problem
    : '⚠️ เพิ่มได้ - ถ้ายังไม่ได้ล็อกอิน แปลว่ากฎ RLS ยังไม่ทำงาน';
}
</script>

<style scoped>
.home-container {
  max-width: 480px;
  margin: 0 auto;
  padding: 10px 0;
}

.hero-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 36px 24px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
}

.icon-badge {
  font-size: 2.8rem;
  margin-bottom: 12px;
  display: inline-block;
}

.hero-title {
  font-size: 1.45rem;
  font-weight: 700;
  color: #0e8c7b; /* สีเขียวเข้มคมชัด */
  margin: 0 0 12px 0;
}

.description {
  color: #475569;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 28px;
}

/* ปุ่มสไตล์พาสเทลขอบมน */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  background-color: #f2fbf7;
  color: #0e8c7b;
  border: 1.5px solid #a7f3d0;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background-color: #e6f7f0;
  border-color: #0e8c7b;
  color: #0b7365;
  transform: translateY(-1px);
}

/* ส่วนปุ่มทดสอบ RLS ชั่วคราว */
.test-rls-container {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px dashed #e2e8f0;
}

.btn-test {
  background-color: #fefce8;
  color: #854d0e;
  border: 1.5px solid #fef08a;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-test:hover {
  background-color: #fef9c3;
  border-color: #eab308;
}

.test-msg {
  margin-top: 12px;
  padding: 10px 14px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.88rem;
  color: #334155;
  font-weight: 600;
  word-break: break-word;
}
</style>