<template>
  <section class="login-container">
    <!-- แถบหัวข้อ - ปรับเป็นสไตล์เดียวกับหน้าตะกร้าสินค้า -->
    <div class="page-header">
      <h2>🔐 เข้าสู่ระบบผู้ดูแล</h2>
    </div>

    <!-- การ์ดฟอร์มเข้าสู่ระบบ -->
    <div class="login-card">
      <form @submit.prevent="login" class="login-form">
        <div class="form-group">
          <label for="email">อีเมล</label>
          <input 
            id="email" 
            v-model.trim="email" 
            type="email" 
            autocomplete="username" 
            placeholder="admin@example.com"
            required 
          />
        </div>

        <div class="form-group">
          <label for="password">รหัสผ่าน</label>
          <div class="password-wrapper">
            <!-- ช่องกรอกรหัสผ่าน - สลับ type ระหว่าง text และ password -->
            <input 
              id="password" 
              v-model="password" 
              :type="showPw ? 'text' : 'password'" 
              autocomplete="current-password" 
              placeholder="••••••••"
              required 
            />
            <!-- ปุ่มสลับแสดง/ซ่อนรหัสผ่าน -->
            <button 
              type="button" 
              @click="showPw = !showPw" 
              :aria-pressed="showPw" 
              class="btn-toggle-pw"
            >
              {{ showPw ? '🙈 ซ่อนรหัส' : '👁️ แสดงรหัส' }}
            </button>
          </div>
        </div>

        <!-- ปุ่มเข้าสู่ระบบ -->
        <button type="submit" :disabled="busy" class="btn-login">
          {{ busy ? '⏳ กำลังเข้าสู่ระบบ...' : '🔑 เข้าสู่ระบบ' }}
        </button>
      </form>

      <!-- role=alert: ถ้าผิดพลาด screen reader อ่านทันที -->
      <p v-if="message" role="alert" class="error-msg">{{ message }}</p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { signIn } from '../store.js';

const email = ref('');
const password = ref('');
const busy = ref(false); // กันกดซ้ำระหว่างรอ
const message = ref('');
const showPw = ref(false); // สถานะ แสดง/ซ่อนรหัสผ่าน (เริ่ม false)
const router = useRouter();

async function login() {
  busy.value = true;
  message.value = await signIn(email.value, password.value);
  busy.value = false;
  if (!message.value) router.push('/admin'); // สำเร็จ -> เข้าหลังบ้าน
}
</script>

<style scoped>
.login-container {
  max-width: 520px;
  margin: 0 auto;
  padding: 10px 0;
}

/* แถบหัวข้อ - แบบเดียวกับหน้าตะกร้าสินค้าและหน้ารายการสินค้า */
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

/* การ์ดฟอร์มเข้าสู่ระบบ */
.login-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 28px 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
}

.form-group label {
  font-size: 0.88rem;
  font-weight: 600;
  color: #475569;
}

/* ครอบกล่องกรอกรหัสผ่านเพื่อวางปุ่มด้านขวา */
.password-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

/* กำหนดสไตล์ช่องกรอกข้อมูลให้สว่าง คมชัด */
.form-group input {
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  background-color: #ffffff !important;
  color: #1e293b !important;
  border: 1.5px solid #cbd5e1;
  border-radius: 12px;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.2s ease;
}

.password-wrapper input {
  padding-right: 100px; /* เว้นพื้นที่ด้านขวาให้ปุ่มแสดง/ซ่อนรหัส */
}

.form-group input::placeholder {
  color: #94a3b8;
}

.form-group input:focus {
  background-color: #ffffff !important;
  border-color: #0e8c7b;
  box-shadow: 0 0 0 3px rgba(14, 140, 123, 0.12);
}

/* ปุ่มสลับแสดง/ซ่อนรหัสผ่าน */
.btn-toggle-pw {
  position: absolute;
  right: 8px;
  background-color: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #475569;
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-toggle-pw:hover {
  background-color: #e6f7f0;
  color: #0e8c7b;
  border-color: #a7f3d0;
}

/* ป้องกันระบบ Autofill ของเบราว์เซอร์เปลี่ยนสีพื้นหลังเป็นสีดำ/เทาทึบ */
.form-group input:-webkit-autofill,
.form-group input:-webkit-autofill:hover,
.form-group input:-webkit-autofill:focus {
  -webkit-text-fill-color: #1e293b !important;
  -webkit-box-shadow: 0 0 0px 1000px #ffffff inset !important;
  transition: background-color 5000s ease-in-out 0s;
}

/* ปุ่มเข้าสู่ระบบ - สไตล์เขียวพาสเทลขอบมน */
.btn-login {
  width: 100%;
  background-color: #f2fbf7;
  color: #0e8c7b;
  border: 1.5px solid #a7f3d0;
  padding: 12px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  margin-top: 6px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.btn-login:hover:not(:disabled) {
  background-color: #e6f7f0;
  border-color: #0e8c7b;
  color: #0b7365;
  transform: translateY(-1px);
}

.btn-login:active:not(:disabled) {
  transform: translateY(0);
}

.btn-login:disabled {
  background-color: #f1f5f9;
  color: #94a3b8;
  border-color: #cbd5e1;
  cursor: not-allowed;
  transform: none;
}

.error-msg {
  margin-top: 18px;
  padding: 10px 14px;
  background-color: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  text-align: center;
}
</style>