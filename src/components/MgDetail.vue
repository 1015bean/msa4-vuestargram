<script setup>
import { onBeforeMount, ref } from 'vue';
import { useBoardDetailStore } from '../stores/useBoardDetailStore';

const boardDetailStore = useBoardDetailStore();
onBeforeMount(boardDetailStore.getBoard);
</script>

<template>
  <div class="container" v-if="boardDetailStore.board">      <!-- 렌더링 에러 막기 위해 board에 데이터 있을 때만 출력-->
    <div class="img" :style="{backgroundImage: `url(${boardDetailStore.board.img})`}"></div>
    <span class="author">작성자: {{ boardDetailStore.board.writer }}</span>
    <span class="content">{{ boardDetailStore.board.content }}</span>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  padding: 20px 5px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: space-between;
}

.img {
  padding-top: 100%;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}

.content {
  font-weight: 900;
  font-size: 20px;
}
</style>