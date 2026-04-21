import MgList from "../components/MgList.vue";
import MgDetail from "../components/MgDetail.vue";
import { createRouter, createWebHistory } from "vue-router";

// 라우터 정의               // **route(라우트): URL경로(path)와 화면(컴포넌트)을 연결해주는 규칙** => 이 url일 때, 이 컴포넌트를 출력하시오
const routes = [           // 여기서 변수routes는 "라우트들을 모아둔" 객체
  { 
    path: '/',                  // path: url의 경로 부분. 전체 url에서 도메인을 제외한 뒤쪽부분  
    component: MgList,          // (path: '/') = (/앞부분은 도메인이므로, 도메인으로 요청이 왔을 때, 즉 메인페이지)
  },
  {
    path: '/show/:id',     // 세그먼트 파라미터(:id): url경로(path)의 일부이며 변하는 값
    component: MgDetail,   // id의 값에 따라 그에 맞는 컴포넌트를 출력
  }
];

// 라우터 객체 생성
const router = createRouter({      // router(라우터): 지정해둔 라우트들을 바탕으로, 실행되는 함수 
  history: createWebHistory(),         // => '이 url일 때, 이 컴포넌트를 출력하시오" '예 출력하겠소'하는 녀석
  routes,
});

export default router;    //router 다른 파일에서 쓸수있도록 익스포트