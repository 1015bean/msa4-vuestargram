import MgList from "../components/MgList.vue";
import MgDetail from "../components/MgDetail.vue";
import { createRouter, createWebHistory } from "vue-router";

// 라우터 정의
const routes = [
  {
    path: '/',            //path: url경로를 '/'기준으로 나눈 각각의 부분   //일반 도메인으로 요청이 왔을 때
    component: MgList,
  },
  {
    path: '/show/:id',     //세그먼트 파라미터: url의 세그먼트(url경로를 '/'기준으로 나눈 각각의 부분)에 대한 추가정보(?id=123;type-admin)
    component: MgDetail,   // 내가 사용해야하는 데이터를 path의 한부분으로 작성하여, 파라미터를 전송하는 방법
                           // 세그번트 파라미터 명은 자유롭게 작성하되, 되도록 알기 쉬운 단어로 설정
  }
];

// 라우터 객체 생성
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;