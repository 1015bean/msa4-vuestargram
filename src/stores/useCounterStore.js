// Pinia
// 전체 혹은 복수의 컴포넌트에서 공용으로 사용가능한 데이터를 작성

import { defineStore } from "pinia";
import { computed, ref } from "vue";

// export const 내보내줄변수명 = defineStore('이 스토어의 고유 id', () => {stare&getters&actions})
export const useCounterStore = defineStore('counter', () => {
  // State (ref): 모든 컴포넌트에서 접근가능한 변수를 선언
  const cnt = ref(0);

  // Getters (computed): state를 기반으로 파생된 파생 데이터
      // 원본 데이터는 유지하고, 읽기전용으로 가공된 결과값을 가져오고 싶을 떄
      // computed(): 식 내부의 데이터값(cnt.value)이 변하면, 미리 식을 처리해서 메모리에 담아둠
  const getOnePlusCnt = computed(() => cnt.value + 1);

  // Actions (function): State를 변경하거나, 비지니스 로직처리를 담당하는 메소드
      // 동기/비동기 로직을 모두 포함 가능
  function addCnt(num) {
    cnt.value += num;
  }

  return{
    cnt,
    getOnePlusCnt,
    addCnt,
  }
});