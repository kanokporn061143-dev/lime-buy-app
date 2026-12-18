// src/supabase.js
import { createClient } from '@supabase/supabase-js';

// อ่านค่า URL และ KEY สำหรับเชื่อมต่อฐานข้อมูลร้านมะกรูดจากไฟล์ .env.local
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_KEY;

// สร้างตัวเชื่อมต่อ Supabase ให้ทุกหน้าในแอปมะกรูดดึงไปใช้ร่วมกัน
export const supabase = createClient(url, key);