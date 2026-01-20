<template>
  <div class="q-pa-md">
    <div class="text-h4 q-mb-md">Cloud Engineering Operations Exam</div>
    
    <div class="q-mb-lg">
      <q-btn 
        color="primary" 
        label="เรียกข้อมูลจาก API" 
        @click="fetchData"
        :loading="loading"
      />
    </div>

    <div v-if="error" class="text-negative q-mb-md">
      {{ error }}
    </div>

    <div v-if="apiData" class="q-mt-lg">
      <q-card class="q-pa-md">
        <q-card-section>
          <div class="text-h6">ข้อมูลจาก Backend API</div>
          <pre class="q-mt-md">{{ formattedData }}</pre>
        </q-card-section>
      </q-card>
    </div>

    <div class="q-mt-lg">
      <div class="text-h6">รายละเอียดการสอบ</div>
      <ul>
        <li>วิชา: วิศวกรรมการพัฒนาปฏิบัติการบนคลาวด์</li>
        <li>รหัสวิชา: 10301347</li>
        <li>วันที่สอบ: 20 มกราคม 2569</li>
        <li>เวลา: 13.00 - 16.00 น.</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const apiData = ref(null);
const loading = ref(false);
const error = ref('');

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const fetchData = async () => {
  loading.value = true;
  error.value = '';
  
  try {
    const response = await axios.get(`${API_URL}/api/demo`);
    apiData.value = response.data;
  } catch (err) {
    error.value = `เกิดข้อผิดพลาด: ${err.message}`;
    console.error('API Error:', err);
  } finally {
    loading.value = false;
  }
};

const formattedData = computed(() => {
  return JSON.stringify(apiData.value, null, 2);
});
</script>