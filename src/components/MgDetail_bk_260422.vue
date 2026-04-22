<script setup>
import axios from 'axios';
import { onBeforeMount, ref } from 'vue';

const board = ref(null);

onBeforeMount(async () => {
  try {
    const res = await axios.get('/data/board.json');
    console.log(res);
    board.value = res.data;
  } catch(error) {
    console.log(error);
  }
  
});
</script>

<template>
  <div class="container" v-if="board">      <!-- 렌더링 에러 막기 위해 board에 데이터 있을 때만 출력-->
    <div class="img" :style="{backgroundImage: `url(${board.img})`}"></div>
    <span class="author">작성자: {{ board.writer }}</span>
    <span class="content">{{ board.content }}</span>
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