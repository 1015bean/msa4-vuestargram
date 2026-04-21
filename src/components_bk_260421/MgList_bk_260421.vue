<script setup>
import axios from 'axios';
import { onBeforeMount, ref } from 'vue';

const boardList = ref([]);

onBeforeMount(getBoardList)             //마운트 전에 사진데이터 받아서 출력하기

async function getBoardList() {         //사진 데이터를 받아오는(출력하는) 함수
  try {
    const res = await axios.get('/data/boards.json');
    console.log(res);
    boardList.value.push(...res.data);
  } catch(error) {
    console.log(error);
  }
}

const props = defineProps({
  'componentNameMgDetail' : String,
});
const emit = defineEmits(['changeComponent']);
</script>

<template>
  <div class="container">
    <div 
    class="card"
    v-for="item in boardList"
    :key="item.id"
    :style="{backgroundImage: `url('${item.img}')`}"
    @click="emit('changeComponent', props.componentNameMgDetail)"
    ></div>
  </div>
  <button type="button" class="btn btn-big btn-gray" @click="getBoardList">Show more posts</button>
</template>

<style scoped>
.container {
  width: 100%;
  padding: 20px 5px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

.card {
  padding-top: 100%;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  border-radius: 15px;
}
</style>