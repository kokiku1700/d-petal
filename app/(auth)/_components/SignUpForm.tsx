import Input from "@/components/Input";
import EmailField from "./EmailField";
import { useEffect, useState } from "react";
import PasswordField from "./PasswordField";
import BirthAndGenderField from "./BirthAndGenderField";
import Button from "@/components/Button";
import Image from "next/image";
import out from "@/public/out.png";
import { signUpSchema } from "@/schemas/auth/sign-up.schema";
import z from "zod";
import { useRouter } from "next/navigation";

const fieldSchema = {
    name: signUpSchema.shape.name,
    nickname: signUpSchema.shape.nickname,
    email: signUpSchema.shape.email,
    password: signUpSchema.shape.password,
    birth: signUpSchema.shape.birth,
    sex: signUpSchema.shape.sex,
} as const;

type FieldKey = keyof typeof fieldSchema | "passwordCheck";

type Status = "idle" | "invalid" | "duplicate" | "available";

type Props = {
    onSwitch: () => void;
};

export default function SignUpForm ({onSwitch}: Props) {
    const [name, setName] = useState("");
    const [nickname, setNickname] = useState("");
    const [nicknameStatus, setNicknameStatus] = useState<Status>("idle");
    const provider = "local";
    const [email, setEmail] = useState("");
    const [emailStatus, setEmailStatus] = useState<Status>("idle");
    const [password, setPassword] = useState("");
    const [passwordStatus, setPasswordStatus] = useState<Status>("idle");
    const [passwordCheck, setPasswordCheck] = useState("");
    const [passwordCheckStatus, setPasswordCheckStatus] = useState<Status>("idle");
    const [birth, setBirth] = useState("");
    const [gender, setGender] = useState<"남" | "여">("남");
    const [errorMessage, setErrorMessage] = useState({
        name: "",
        nickname: "",
        email: "",
        password: "",
        passwordCheck: "",
        birth: "",
    });
    const router = useRouter();

    useEffect(() => {
        setErrorMessage(prev => ({
            ...prev,
            "nickname": "",
        }));
        setNicknameStatus("idle");
    }, [nickname]);

    useEffect(() => {
        setErrorMessage(prev => ({
            ...prev,
            "email": "",
        }));
        setEmailStatus("idle");
    }, [email]);

    useEffect(() => {
        setErrorMessage(prev => ({
            ...prev,
            "password": "",
            "passwordCheck": ""
        }));
        setPasswordStatus("idle");
        setPasswordCheckStatus("idle")
    }, [password]);

    useEffect(() => {
        setErrorMessage(prev => ({
            ...prev,
            "passwordCheck": ""
        }));
        setPasswordCheckStatus("idle")
    }, [passwordCheck]);

    // zod를 활용해 값을 검증한다.
    const validateField = ( schema: z.ZodTypeAny, value: unknown ) => {
        const result = schema.safeParse(value);
        
        return result.success ? null : result.error.issues[0].message ?? "Invalid";
    };

    // focus out시 입력값을 검증해서 에러메세지를 여부를 판단
    const onBlur = ( field: FieldKey, value: unknown ) => { 
        if ( field === "passwordCheck" ) {
            if ( password === passwordCheck && passwordCheck !== "" ) {
                setErrorMessage(prev => ({
                    ...prev,
                    [field]: "비밀번호가 일치합니다.",
                }));
                setPasswordCheckStatus("available");
            } else {
                setErrorMessage(prev => ({
                    ...prev,
                    [field]: "비밀번호를 확인해주세요.",
                }));
                setPasswordCheckStatus("invalid");
            };
        } else {
            const msg = validateField(fieldSchema[field], value);

            if ( msg === null && field === "password" ) {
                setPasswordStatus("available");
                setErrorMessage(prev => ({
                    ...prev,
                    "password": "사용 가능합니다.",
                }));
                return;
            };

            setErrorMessage(prev => ({
                ...prev,
                [field]: msg,
            }));
        };     
    };

    // 닉네임 중복 검사
    const nicknameCheck = async() => {
        const msg = validateField(fieldSchema.nickname, nickname);

        if ( msg ) {
            setErrorMessage(prev => ({
                ...prev,
                "nickname": msg,
            }));
            setNicknameStatus("invalid");
            return;
        };

        const res = await fetch(`/api/nickname-check?nickname=${encodeURIComponent(nickname)}`);

        if ( !res.ok ) {
            setErrorMessage(prev => ({
                ...prev,
                nickname: "닉네임 확인 중 오류가 발생했습니다.",
            }));
            setNicknameStatus("invalid");
            return;
        };

        const data = await res.json();

        if ( data.isDuplicate ) {
            setErrorMessage(prev => ({
                ...prev,
                "nickname": "사용 중인 닉네임입니다.",
            }));
            setNicknameStatus("duplicate");
        } else {
            setErrorMessage(prev => ({
                ...prev,
                "nickname": "사용 가능한 닉네임입니다.",
            }));
            setNicknameStatus("available");
        };
    };
    
    // 이메일 중복 검사
    const emailCheck = async() => {
        const msg = validateField(fieldSchema.email, email);

        if ( msg ) {
            setErrorMessage(prev => ({
                ...prev,
                "email": msg,
            }));
            setEmailStatus("invalid");
            return;
        };

        const res = await fetch(`/api/email-check?email=${encodeURIComponent(email)}&provider=local`);

        if ( !res.ok ) {
            setErrorMessage(prev => ({
                ...prev,
                "email": "이메일 확인 중 오류가 발생했습니다.",
            }));
            setEmailStatus("invalid");
            return;
        }

        const data = await res.json();

        if ( data.isDuplicate ) {
            setErrorMessage(prev => ({
                ...prev,
                "email": "이미 존재하는 이메일 입니다.",
            }));
            setEmailStatus("duplicate");
        } else {
            setErrorMessage(prev => ({
                ...prev,
                "email": "사용 가능한 이메일 입니다.",
            }));
            setEmailStatus("available");
        }
    };

    // 회원 가입 폼에 입력한 값 최종 확인 및 서버에 제출
    const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log()
        const res = await fetch("/api/sign-up", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name,
                nickname,
                provider: provider,
                email,
                password,
                birth,
                sex: gender,
            }),
        });

        if ( res.ok ) {
            alert("회원가입이 완료되었습니다. 다시 로그인해주세요.");
            window.location.reload();
        };
        
    };

    return (
        <form
            onSubmit={onSubmit}
            autoComplete="off"
            className="
                relative w-full h-full
                overflow-y-auto
                bg-gradient-to-b from-white to-[#fff6fb]">
            <div className="
                min-h-full flex flex-col
                px-6 py-6 sm:px-10">
                {/* 뒤로 가기 */}
                <button
                    type="button"
                    onClick={onSwitch}
                    className="
                        flex items-center gap-2 self-start
                        text-sm text-[#74667d]
                        cursor-pointer
                        hover:text-[#3b2f4a]
                        transition-colors">
                    <Image
                        src={out}
                        alt="returnLogin"
                        width={22}/>
                    로그인으로 돌아가기
                </button>

                {/* 회원가입 콘텐츠 */}
                <div className="
                    w-full max-w-[640px]
                    mx-auto my-auto py-6
                    flex flex-col gap-6">
                    {/* 제목 */}
                    <header className="text-center mb-2">
                        <h1 className="
                            text-3xl font-bold
                            text-[#3b2f4a]">
                            회원가입
                        </h1>

                        <p className="
                            mt-2 text-sm text-[#938797]">
                            당신의 일상을 기록할 공간을 만들어 보세요.
                        </p>
                    </header>

                    {/* 이름 및 닉네임 */}
                    <div className="
                        grid grid-cols-1 gap-4
                        xl:grid-cols-2">
                        {/* 이름 */}
                        <div className="min-w-0">
                            <label className="
                                block mb-1.5
                                text-sm font-semibold
                                text-[#3b2f4a]">
                                이름
                                <span className="ml-1 text-red-500">
                                    *
                                </span>
                            </label>

                            <Input
                                name="name"
                                type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                onBlur={() => onBlur("name", name)}
                                variant="signup"
                                maxLength={5}/>

                            <p className="
                                min-h-5 mt-1
                                text-xs text-red-500">
                                {errorMessage.name}
                            </p>
                        </div>

                        {/* 닉네임 */}
                        <div className="min-w-0">
                            <label className="
                                block mb-1.5
                                text-sm font-semibold
                                text-[#3b2f4a]">
                                닉네임
                                <span className="ml-1 text-red-500">
                                    *
                                </span>
                            </label>

                            <div className="flex items-center gap-2">
                                <div className="flex-1 min-w-0">
                                    <Input
                                        name="nickname"
                                        type="text"
                                        value={nickname}
                                        onChange={e =>
                                            setNickname(e.target.value)
                                        }
                                        onBlur={() =>
                                            onBlur("nickname", nickname)
                                        }
                                        variant="signup"
                                        maxLength={16}/>
                                </div>

                                <div className="shrink-0">
                                    <Button
                                        type="button"
                                        object="중복확인"
                                        variant="duplication"
                                        onClick={nicknameCheck}/>
                                </div>
                            </div>

                            <p className={`
                                min-h-5 mt-1 text-xs
                                ${nicknameStatus === "available"
                                    ? "text-green-600"
                                    : "text-red-500"}`}>
                                {errorMessage.nickname}
                            </p>
                        </div>
                    </div>

                    {/* 이메일 */}
                    <EmailField
                        value={email}
                        onChange={setEmail}
                        onClick={emailCheck}
                        status={emailStatus}
                        message={errorMessage.email}/>

                    {/* 비밀번호 */}
                    <PasswordField
                        password={password}
                        passwordCheck={passwordCheck}
                        onChangePw={setPassword}
                        onChangePwCheck={setPasswordCheck}
                        onBlurPw={() =>
                            onBlur("password", password)
                        }
                        onBlurPwCheck={() =>
                            onBlur("passwordCheck", passwordCheck)
                        }
                        errMsgPw={errorMessage.password}
                        errMsgPwCheck={errorMessage.passwordCheck}
                        passwordStatus={passwordStatus}
                        passwordCheckStatus={passwordCheckStatus}/>

                    {/* 생년월일 및 성별 */}
                    <BirthAndGenderField
                        birthValue={birth}
                        onChangeBirth={setBirth}
                        genderValue={gender}
                        onChangeGender={setGender}/>

                    {/* 회원가입 버튼 */}
                    <div className="w-full mt-2">
                        <Button
                            type="submit"
                            object="회원가입"
                            variant="submit"/>
                    </div>

                    {/* 로그인 이동 */}
                    <p className="
                        text-center text-sm text-gray-500">
                        이미 계정이 있으신가요?
                        <button
                            type="button"
                            onClick={onSwitch}
                            className="
                                ml-2 font-semibold
                                text-[#9875a5]
                                hover:underline
                                cursor-pointer
                            ">
                            로그인
                        </button>
                    </p>
                </div>
            </div>
        </form>
    );
}