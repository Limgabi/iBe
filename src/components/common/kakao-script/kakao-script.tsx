"use client";

import Script from "next/script";

export default function KakaoScript() {
  const onLoad = () => {
    const key = process.env.NEXT_PUBLIC_KAKAO_API_KEY;
    if (!key) return;

    if (window.Kakao && !window.Kakao.isInitialized()) {
      window.Kakao.init(key);
    }
  };

  return (
    <Script
      src="https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js"
      integrity="sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj"
      crossOrigin="anonymous"
      async
      onLoad={onLoad}
    />
  );
}
