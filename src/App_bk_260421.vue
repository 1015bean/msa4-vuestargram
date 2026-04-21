<script setup>
import { ref } from 'vue';
import MgHeader from './components/MgHeader.vue';
import MgList from './components/MgList.vue';
import MgDetail from './components/MgDetail.vue';

const mainComponentList = ['MgList', 'MgDetail'];
const seletedMainComponent = ref('MgList');

function changeComponent(seletedComponent) {
  seletedMainComponent.value = seletedComponent;
}
</script>

<template>
  <MgHeader />
  <div class="main">
    <MgList 
      :componentNameMgDetail="mainComponentList[1]"
      @changeComponent="changeComponent"
      v-if="seletedMainComponent === mainComponentList[0]"
    />
    <MgDetail 
      v-else-if="seletedMainComponent === mainComponentList[1]"
    />
  </div>
</template>

<style>
.main {       /* main안 Mglist의 요소(카드컨테이너와 최하단버튼)을 새로 정렬 */
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>