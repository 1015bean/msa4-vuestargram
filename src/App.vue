<script setup>
import MgHeader from './components/MgHeader.vue';
import MgList from './components/MgList.vue';
import MgDetail from './components/MgDetail.vue';
import { RouterView } from 'vue-router';
import PiniaTest from './components/PiniaTest.vue';

</script>

<template>
  <PiniaTest />
  <MgHeader />
  <div class="main">
    <!-- RouterView: 라우터 처리 후, 보여주기로 결정된 컴포넌트를 "렌더링할 위치"를 지정 -->
    <RouterView />
  </div>
</template>

<style>
.main {      
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>