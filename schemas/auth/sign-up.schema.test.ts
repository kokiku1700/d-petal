import { describe, it, expect } from "vitest";
import { signUpFormSchema, signUpSchema } from "./sign-up.schema";

const validData = {
    name: "홍길동",
    nickname: "테스트유저",
    email: "test@gmail.com",
    provider: "google",
    password: "Test1234!@#$",
    confirmPassword: "Test1234!@#$",
    birth: "1996/12/21",
    sex: "남",
};

describe("회원가입 스키마 성공 테스트", () => {
    it("올바른 회원가입 데이터는 검증에 성공한다", () => {
        const result = signUpFormSchema.safeParse(validData);

        expect(result.success).toBe(true);
    });
});

describe("회원가입 빈 값 실패 테스트", () => {
    it.each([
        "name",
        "nickname",
        "email",
        "provider",
        "password",
        "confirmPassword",
        "birth",
        "sex",
    ])("%s 값이 비어 있으면 검증에 실패한다", (field) => {
        const result = signUpFormSchema.safeParse({
            ...validData,
            [field]: "",
        });

        expect(result.success).toBe(false);
    });
    
});

describe("회원가입 이름 실패 테스트", () => {
    it.each([
        ["앙", "이름이 한 글자인 경우"],
        ["홍ㅇ길동", "독립된 자음이 존재하는 경우"],
        ["홍ㅏ길동", "독립된 모음이 존재하는 경우"],
        ["홍123", "숫자가 포함된 경우"],
        ["홍길동!", "특수문자가 포함된 경우"],
        ["홍길동길동동", "6글자 이상인 경우"],
    ])("%s - %s 검증에 실패한다.", (name) => {
        const result = signUpFormSchema.safeParse({
            ...validData,
            name,
        });

        expect(result.success).toBe(false);

        if ( !result.success ) {
            expect(
                result.error.issues.some(
                    (issue) => issue.path[0] === "name"
                )
            ).toBe(true);
        }
    });
});

describe("회원가입 닉네임 실패 테스트", () => {
    it.each([
        ["동", "닉네임이 한 글자인 경우"],
        ["홍ㅇ길동", "독립된 자음이 존재하는 경우"],
        ["홍ㅏ길동", "독립된 모음이 존재하는 경우"],
        ["동도옹동랑댱츠차딘챚비우키다챋사추", "닉네임이 17자 이상인 경우"],
    ])("%s - %s 검증에 실패한다.", (nickname) => {
        const result = signUpFormSchema.safeParse({
            ...validData,
            nickname,
        });

        expect(result.success).toBe(false);
    });
});

describe("회원가입 패스워드 실패 테스트", () => {
    it.each([
        ["Aa1!aaa", "비밀번호가 7글자인 경우"],
        ["Aa1!aaaaaaaaaaaaa", "비밀번호가 17글자인 경우"],
        ["aaaa1111!!!!", "대문자가 포함되지 않은 경우"],
        ["AAAA1111!!!!", "소문자가 포함되지 않은 경우"],
        ["Aaaa11111", "특수문자가 포함되지 않은 경우"],
        ["Aaaaa!!!!", "숫자가 포함되지 않은 경우"],
        ["Aaaa1111!하", "한글이 포함된 경우"],
    ])("%s - %s 검증에 실패한다.", (password) => {
        const result = signUpFormSchema.safeParse({
            ...validData,
            password,
        });

        expect(result.success).toBe(false);
    });
});

describe("회원가입 비밀번호 확인 테스트", () => {
    it("비밀번호와 비밀번호 확인이 일치하면 검증에 성공한다.", () => {
        const result = signUpFormSchema.safeParse({
            ...validData,
            confirmPassword: validData.password,
        });

        expect(result.success).toBe(true);
    });

    it.each([
        ["Test5678!@#$", "비밀번호가 일치하지 않는 경우"],
        ["", "비밀번호 확인이 비어 있는 경우"],
        ["test1234!@#$", "대소문자가 일치하지 않는 경우"],
        ["Test1234!@#$ ", "공백이 추가된 경우"],
    ])("%s - %s 검증에 실패한다.", (confirmPassword) => {
        const result = signUpFormSchema.safeParse({
            ...validData,
            confirmPassword,
        });

        expect(result.success).toBe(false);
    })
});