"use client";

import Input from "@/components/Input";
import { Dispatch, SetStateAction } from "react";

type Props = {
    password: string;
    passwordCheck: string;
    onChangePw: Dispatch<SetStateAction<string>>;
    onChangePwCheck: Dispatch<SetStateAction<string>>;
    onBlurPw: () => void;
    onBlurPwCheck: () => void;
    errMsgPw: string;
    errMsgPwCheck: string;
    passwordStatus: string;
    passwordCheckStatus: string;
};

export default function PasswordField({
    password,
    passwordCheck,
    onChangePw,
    onChangePwCheck,
    onBlurPw,
    onBlurPwCheck,
    errMsgPw,
    errMsgPwCheck,
    passwordStatus,
    passwordCheckStatus,
}: Props) {
    return (
        <div className="@container w-full min-w-0">
            <div className="
                grid grid-cols-1 gap-4
                @min-[480px]:grid-cols-2">
                {/* 비밀번호 */}
                <div className="min-w-0">
                    <label className="
                        block mb-1.5
                        text-sm font-semibold text-[#3b2f4a]">
                        비밀번호
                        <span className="ml-1 text-red-500">*</span>
                    </label>

                    <Input
                        name="password"
                        type="password"
                        value={password}
                        onChange={e => onChangePw(e.target.value)}
                        onBlur={onBlurPw}
                        placeholder="비밀번호를 입력해주세요."
                        variant="signup"
                        maxLength={16}/>

                    <p
                        aria-live="polite"
                        className={`
                            min-h-5 mt-1 text-xs
                            ${passwordStatus === "available"
                                ? "text-green-600"
                                : "text-red-500"}
                        `}>
                        {errMsgPw}
                    </p>
                </div>

                {/* 비밀번호 확인 */}
                <div className="min-w-0">
                    <label className="
                        block mb-1.5
                        text-sm font-semibold text-[#3b2f4a]">
                        비밀번호 확인
                        <span className="ml-1 text-red-500">*</span>
                    </label>

                    <Input
                        name="passwordCheck"
                        type="password"
                        value={passwordCheck}
                        onChange={e => onChangePwCheck(e.target.value)}
                        onBlur={onBlurPwCheck}
                        placeholder="비밀번호를 다시 입력해주세요."
                        variant="signup"
                        maxLength={16}/>

                    <p
                        aria-live="polite"
                        className={`
                            min-h-5 mt-1 text-xs
                            ${passwordCheckStatus === "available"
                                ? "text-green-600"
                                : "text-red-500"}
                        `}>
                        {errMsgPwCheck}
                    </p>
                </div>
            </div>
        </div>
    );
}