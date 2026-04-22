import axios, { AxiosError } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useBoardDetailStore = defineStore('boardDetail', () => {
  // state
  const board = ref(null);

  // action
  async function getBoard() {
    try {
      const res = await axios.get('/data/board.json');
      board.value = res.data;
    } catch(error) {
      console.log(error);
    }
  }

  return {
    board,
    getBoard,
  }
})
