/** 클래스 이름을 이어 붙여요. 거짓 값은 빼요. */
export const cx = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ');
