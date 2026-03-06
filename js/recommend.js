/**
 * CharMap AI Recommend Engine
 * 키워드 → 이모지/특수문자 세트 추천
 * 클라이언트 사이드 (백엔드 불필요)
 */

const RecommendEngine = {
  // 상황별 키워드-이모지 매핑 DB
  mappings: {
    // === 감정 ===
    "축하": { label: "축하 세트", emojis: "🎉🎊🥳🎈🎁🎂🥂🍾🏆👏✨🌟", tags: ["축하", "생일", "기념일", "파티"] },
    "사랑": { label: "사랑 세트", emojis: "❤️💕💖💗💘💝😍🥰😘💑💐🌹", tags: ["사랑", "연애", "하트", "로맨스"] },
    "슬픔": { label: "슬픔 세트", emojis: "😢😭😞😔💔😿🥺😥😰😓😩🤧", tags: ["슬픔", "눈물", "우울", "아픔"] },
    "화남": { label: "화남 세트", emojis: "😡🤬😤💢👊🔥💥😠🗯️😾⚡💣", tags: ["화남", "분노", "열받음", "짜증"] },
    "행복": { label: "행복 세트", emojis: "😊😄😁🥰🤗💛✨🌈🦋🌻🎵😸", tags: ["행복", "기쁨", "즐거움", "웃음"] },
    "놀람": { label: "놀라움 세트", emojis: "😱😲🤯😮‍💨🫢😳🙀❗⁉️🫣😵‍💫🤭", tags: ["놀람", "깜짝", "충격", "놀라움"] },
    "피곤": { label: "피곤 세트", emojis: "😴💤😪🥱😮‍💨🫠😵‍💫🛌☕🧸😶‍🌫️🫥", tags: ["피곤", "졸림", "지침", "휴식"] },
    "응원": { label: "응원 세트", emojis: "💪👍🙌🤝🏆⭐🔥✨🎯🚀💯🫶", tags: ["응원", "힘내", "파이팅", "격려"] },

    // === 상황 ===
    "생일": { label: "생일 축하 세트", emojis: "🎂🎉🎈🎁🥳🎊🕯️🍰🥂🌟✨🎵", tags: ["생일", "축하", "케이크", "파티"] },
    "크리스마스": { label: "크리스마스 세트", emojis: "🎄🎅🤶🦌❄️⛄🎁🌟🔔🕯️🧣🎿", tags: ["크리스마스", "성탄", "산타", "겨울"] },
    "새해": { label: "새해 세트", emojis: "🎆🎇🥂🎊🎉🌅🐉🧧🏮🎋🌸🙏", tags: ["새해", "신년", "설날", "복"] },
    "졸업": { label: "졸업 세트", emojis: "🎓🎉📚🏫👨‍🎓👩‍🎓📜🎊🥂🌟💐✨", tags: ["졸업", "학교", "학위", "축하"] },
    "결혼": { label: "결혼 세트", emojis: "💒💍👰🤵💕🥂🎊🌹💐🎶✨🤍", tags: ["결혼", "웨딩", "신혼", "약혼"] },
    "여행": { label: "여행 세트", emojis: "✈️🗺️🧳🏖️🌍🚗📸🏔️🌅🎒🗼⛺", tags: ["여행", "휴가", "관광", "비행기"] },
    "음식": { label: "맛있는 음식 세트", emojis: "🍔🍕🍣🍜🍰🍦🥤☕🍷🌮🥗🍩", tags: ["음식", "맛집", "먹스타그램", "밥"] },
    "운동": { label: "운동/건강 세트", emojis: "💪🏋️🏃🧘🚴⚽🏀🎾🏊🥊🧗🏄", tags: ["운동", "건강", "체육", "스포츠"] },
    "날씨": { label: "날씨 세트", emojis: "☀️🌤️⛅🌧️⛈️🌈❄️💨🌪️🌡️🌊🌙", tags: ["날씨", "맑음", "비", "눈"] },
    "공부": { label: "공부 세트", emojis: "📚📖✏️📝💡🎯🧠📐🔬💻🏫📋", tags: ["공부", "학습", "시험", "독서"] },

    // === SNS / 업무 ===
    "업무": { label: "업무 세트", emojis: "💼📊📈📋✅📌🗓️💡🤝🏢📧⏰", tags: ["업무", "회사", "직장", "미팅"] },
    "회의": { label: "회의 세트", emojis: "🗓️📋💬🤝📊💡📌⏰🏢📈🎯✅", tags: ["회의", "미팅", "토론", "발표"] },
    "완료": { label: "완료/성공 세트", emojis: "✅✔️🎯💯🏆🎉👍🙌🏅🌟💪🚀", tags: ["완료", "성공", "달성", "끝"] },
    "주의": { label: "주의/경고 세트", emojis: "⚠️🚨❗❌🔴🛑⛔📛🚫💀☢️🔥", tags: ["주의", "경고", "위험", "금지"] },
    "프로필": { label: "프로필 꾸미기", emojis: "✨🌟💫⭐🌙🦋🌸🍀🎀💎🧸🌈", tags: ["프로필", "꾸미기", "인스타", "바이오"] },
    "카페": { label: "카페/커피 세트", emojis: "☕🍵🧋🥐🍰🎂🍪🧁🌿🪴📚🎵", tags: ["카페", "커피", "디저트", "브런치"] },

    // === 동물 ===
    "강아지": { label: "강아지 세트", emojis: "🐶🐕🦮🐾🦴🏠❤️🎾🌳😍🐩🐕‍🦺", tags: ["강아지", "개", "반려견", "댕댕이"] },
    "고양이": { label: "고양이 세트", emojis: "🐱🐈😺😸😻🐾🧶🐟🏠❤️😹🐈‍⬛", tags: ["고양이", "냥이", "반려묘", "캣"] },

    // === 계절 ===
    "봄": { label: "봄 세트", emojis: "🌸🌺🌷🌼🦋🐝🌱🌿☀️🍀💐🌈", tags: ["봄", "벚꽃", "꽃", "따뜻"] },
    "여름": { label: "여름 세트", emojis: "☀️🏖️🌊🍉🌴🧊🍦🌺🐚🏄🌻🎆", tags: ["여름", "바다", "수박", "더위"] },
    "가을": { label: "가을 세트", emojis: "🍂🍁🌾🎃🦊🌰🍄🧣☕📚🌅🏔️", tags: ["가을", "단풍", "추석", "선선"] },
    "겨울": { label: "겨울 세트", emojis: "❄️⛄🌨️🧣🧤☕🎄🕯️🏔️🎿🤶🔥", tags: ["겨울", "눈", "추위", "따뜻"] },

    // === 특수문자 조합 ===
    "구분선": { label: "구분선 모음", emojis: "─━═╌╍┄┅┈┉▬▭◆◇○●", tags: ["구분선", "라인", "줄", "경계"], type: "symbols" },
    "별": { label: "별/장식 모음", emojis: "★☆✦✧✩✪✫✬✭✮✯✰❂❃✲✳✴✵✶✷", tags: ["별", "스타", "장식", "꾸미기"], type: "symbols" },
    "화살표": { label: "화살표 모음", emojis: "←→↑↓↔↕⇐⇒⇑⇓➜➡⬅⬆⬇⤴⤵↩↪", tags: ["화살표", "방향", "arrow"], type: "symbols" },
    "체크": { label: "체크/선택 모음", emojis: "✓✔✕✖✗✘☐☑☒○●◎◉", tags: ["체크", "확인", "선택", "체크박스"], type: "symbols" },
    "하트": { label: "하트 모음", emojis: "❤️🧡💛💚💙💜🖤🤍🤎💔❣💕💞💓💗💖💘💝♡♥", tags: ["하트", "심장", "사랑"], type: "mixed" },
    "괄호": { label: "괄호/꾸미기", emojis: "「」『』【】〖〗《》〈〉❮❯❰❱⌈⌉⌊⌋", tags: ["괄호", "꺽쇠", "꾸미기"], type: "symbols" },
  },

  // 퍼지 매칭
  fuzzyMatch(query, tags) {
    const q = query.toLowerCase().trim();
    return tags.some(tag => {
      if (tag.includes(q) || q.includes(tag)) return true;
      // 초성 매칭
      if (isChosung(q)) {
        return getChosung(tag).includes(q);
      }
      return false;
    });
  },

  // 추천 실행
  recommend(query) {
    if (!query || !query.trim()) {
      return Object.values(this.mappings);
    }
    const q = query.trim().toLowerCase();
    const results = [];

    for (const [key, data] of Object.entries(this.mappings)) {
      if (key.includes(q) || this.fuzzyMatch(q, data.tags)) {
        results.push(data);
      }
    }

    return results;
  },

  // 카테고리별 그룹
  getCategories() {
    return [
      { id: "emotion", label: "감정", keys: ["축하","사랑","슬픔","화남","행복","놀람","피곤","응원"] },
      { id: "situation", label: "상황", keys: ["생일","크리스마스","새해","졸업","결혼","여행","음식","운동","날씨","공부"] },
      { id: "sns", label: "SNS/업무", keys: ["업무","회의","완료","주의","프로필","카페"] },
      { id: "animal", label: "동물", keys: ["강아지","고양이"] },
      { id: "season", label: "계절", keys: ["봄","여름","가을","겨울"] },
      { id: "symbols", label: "특수문자", keys: ["구분선","별","화살표","체크","하트","괄호"] },
    ];
  },

  // 특정 카테고리 추천
  getByCategory(catId) {
    const cat = this.getCategories().find(c => c.id === catId);
    if (!cat) return Object.values(this.mappings);
    return cat.keys.map(k => this.mappings[k]).filter(Boolean);
  }
};
