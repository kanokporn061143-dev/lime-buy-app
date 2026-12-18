<template>
  <div class="container">
    <!-- เมนูนำทาง (Navigation Bar) -->
    <nav aria-label="เมนูหลัก">
      <div class="nav-links">
        <router-link to="/">🏠 หน้าแรก</router-link>
        <router-link to="/products">🍃 สินค้า</router-link>
        <router-link to="/cart">🛒 ตะกร้า ({{ itemCount }})</router-link>
        
        <!-- ซ่อนเมนูหลังบ้านจากคนทั่วไป (ด่านหน้าจอ – ด่านจริงยังเป็น guard + RLS) -->
        <router-link v-if="user" to="/admin">⚙️ หลังบ้าน</router-link>
      </div>

      <!-- ยังไม่ล็อกอิน -> ลิงก์เข้าสู่ระบบ | ล็อกอินแล้ว -> อีเมลย่อ + ปุ่มออกจากระบบ -->
      <router-link v-if="!user" to="/login" class="login-link">🔑 เข้าสู่ระบบ</router-link>
      <div v-else class="user-menu">
        <span class="user-email" :title="user.email">👤 {{ user.email }}</span>
        <button @click="logout" class="btn-logout">ออกจากระบบ</button>
      </div>
    </nav>

    <!-- แจ้งเมื่อข้อมูลเปลี่ยนจากเครื่องอื่น (Realtime Alert) -->
    <p v-if="liveMsg" class="live" role="status" aria-live="polite">
      {{ liveMsg }}
    </p>

    <!-- พื้นที่แสดงผลหน้าปัจจุบันตาม URL -->
    <main id="main" tabindex="-1">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
  itemCount, 
  loadProducts, 
  liveMsg, 
  startRealtime, 
  stopRealtime,
  user,
  signOut
} from './store.js';

const router = useRouter();

async function logout() {
  await signOut();
  router.push('/');
}

onMounted(() => {
  loadProducts();
  startRealtime();
});

onUnmounted(stopRealtime);
</script>

<style>
body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #f8fafc;
  color: #334155;
}

.container {
  max-width: 580px;
  margin: 0 auto;
  padding: 24px 16px;
}

/* แถบเมนูนำทาง */
nav { 
  display: flex; 
  justify-content: space-between;
  align-items: center;
  gap: 8px; 
  padding: 8px 12px; 
  background-color: #ffffff;
  border-radius: 16px;
  margin-bottom: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  flex-wrap: wrap;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

nav a { 
  padding: 8px 10px; 
  border-radius: 10px; 
  text-decoration: none; 
  color: #475569;
  font-weight: 600;
  font-size: 0.88rem;
  transition: all 0.2s ease;
  white-space: nowrap;
}

nav a:hover {
  background-color: #f1f5f9;
  color: #0e8c7b;
}

/* ไฮไลต์เมนูของหน้าที่เปิดใช้อยู่ - สีเขียวพาสเทล */
nav a.router-link-exact-active { 
  background: #e6f7f0 !important; 
  color: #0e8c7b !important; 
  border-color: #a7f3d0 !important;
  font-weight: 700;
}

/* ปุ่มเข้าสู่ระบบ */
.login-link {
  border: 1.5px solid #a7f3d0;
  background-color: #f2fbf7;
  color: #0e8c7b;
}

.login-link:hover {
  background-color: #e6f7f0;
}

/* จัดส่วนแสดงผู้ใช้และปุ่มออกจากระบบให้อยู่ในกล่องพาสเทลสวยงาม */
.user-menu {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #f8fafc;
  padding: 4px 6px 4px 10px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

/* ตัดย่ออีเมลยาวให้อยู่ในแถบ ไม่ดันปุ่มหลุดขอบ */
.user-email {
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.82rem;
  color: #334155;
  font-weight: 600;
}

/* ปุ่มออกจากระบบแนวนอน ขอบมนสวยงาม */
.btn-logout {
  white-space: nowrap;
  background-color: #fff1f2;
  color: #e11d48;
  border: 1px solid #fecdd3;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-logout:hover {
  background-color: #ffe4e6;
  border-color: #fda4af;
  transform: translateY(-1px);
}

.btn-logout:active {
  transform: translateY(0);
}

.live {
  background-color: #f0fdf4;
  color: #166534;
  border: 1px solid #bbf7d0;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  margin-bottom: 16px;
  text-align: center;
}

main:focus { 
  outline: none; 
}
</style>