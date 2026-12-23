import Input from "@/components/Input";
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";

type Props = {
    birthValue: string;
    genderValue: string;
    onChangeBirth: Dispatch<SetStateAction<string>>;
    onChangeGender: Dispatch<SetStateAction<"남" | "여">>;
}

function SplitBirth ( birth: string ) {
    const [yyyy="", mm="", dd=""] = birth.split("/");

    return { yyyy, mm, dd };
};

export default function BirthAndGenderField ({ birthValue, onChangeBirth, genderValue, onChangeGender}: Props) {
    const inputBirth = SplitBirth(birthValue);
    const [yyyymmdd, setYyyymmdd] = useState({
        year: inputBirth.yyyy,
        month: inputBirth.mm,
        date: inputBirth.dd,
    });

    const birth = useMemo(() => {
        if ( !yyyymmdd.year || !yyyymmdd.month || !yyyymmdd.date ) return "";
        return `${yyyymmdd.year}/${yyyymmdd.month}/${yyyymmdd.date}`
    }, [yyyymmdd]);

    useEffect(() => {
        onChangeBirth(birth);
    }, [birth]);

    const onChangeMaxMin = ( e: React.FocusEvent<HTMLInputElement> ) => {
        const { name, value } = e.target;
        const nowYear = new Date().getFullYear();

        if ( name === "year" ) {
            if ( Number(value) > nowYear ) {
                setYyyymmdd(prev => ({...prev, [name]: nowYear.toString()}));
            } else if ( Number(value) < 0 ) {
                setYyyymmdd(prev => ({...prev, [name]: "1900"}));
            } else {
                setYyyymmdd(prev => ({...prev, [name]: value}));
            };
        } else if ( name === "month" ) {
            if ( Number(value) < 0 ) {
                setYyyymmdd(prev => ({...prev, [name]: "1"}));
            } else if ( Number(value) > 12 ) {
                setYyyymmdd(prev => ({...prev, [name]: "12"}));
            } else {
                setYyyymmdd(prev => ({...prev, [name]: value}));
            }
        } else if ( name === "date" ) {
            const lastDay = 
                yyyymmdd.year !== "" && yyyymmdd.month !== "" 
                ? new Date(Number(yyyymmdd.year), Number(yyyymmdd.month), 0).getDate() 
                : 31;
            if ( Number(value) > lastDay ) {
                setYyyymmdd(prev => ({...prev, [name]: lastDay.toString()}));
            } else if ( Number(value) < 0 ) {
                setYyyymmdd(prev => ({...prev, [name]: "1"}));
            } else {
                setYyyymmdd(prev => ({...prev, [name]: value}));
            }
        };
    };

    const onBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const s = value.trim();
 
        if ( name === "year" ) {
            if ( Number(value) === 0 ) {
                setYyyymmdd(prev => ({...prev, [name]: "1900"}));
            }
        } else {
            if ( Number(value) === 0 ) {
                setYyyymmdd(prev => ({...prev, [name]: "01"}));
            }

            if ( s.length === 1 ) {
                setYyyymmdd(prev => ({
                    ...prev, 
                    [name]: s.padStart(2, "0"),
                }));
            };
        };
    };

    const onClickChangeGender = ( value: "남" | "여") => {
        if ( genderValue === value ) return;
        onChangeGender(value);
    };

    return (
        <div className="@container w-full min-w-0">
            <div className="
                grid grid-cols-1 gap-4
                @min-[480px]:grid-cols-[3fr_2fr]">
                {/* 생년월일 */}
                <div className="min-w-0">
                    <label className="
                        block mb-1.5
                        text-sm font-semibold text-[#3b2f4a]">
                        생년월일
                        <span className="ml-1 text-red-500">*</span>
                    </label>

                    <div className="flex items-center gap-2">
                        {/* 연도 */}
                        <div className="flex-[1.4] min-w-0">
                            <Input
                                name="year"
                                type="number"
                                value={yyyymmdd.year}
                                onChange={onChangeMaxMin}
                                onBlur={onBlur}
                                variant="signup"
                                placeholder="YYYY"/>
                        </div>

                        <span className="shrink-0 text-sm text-gray-400">
                            /
                        </span>

                        {/* 월 */}
                        <div className="flex-1 min-w-0">
                            <Input
                                name="month"
                                type="number"
                                value={yyyymmdd.month}
                                onChange={onChangeMaxMin}
                                onBlur={onBlur}
                                variant="signup"
                                placeholder="MM"/>
                        </div>

                        <span className="shrink-0 text-sm text-gray-400">
                            /
                        </span>

                        {/* 일 */}
                        <div className="flex-1 min-w-0">
                            <Input
                                name="date"
                                type="number"
                                value={yyyymmdd.date}
                                onChange={onChangeMaxMin}
                                onBlur={onBlur}
                                variant="signup"
                                placeholder="DD"/>
                        </div>
                    </div>
                </div>

                {/* 성별 */}
                <fieldset className="min-w-0">
                    <legend className="
                        mb-1.5
                        text-sm font-semibold text-[#3b2f4a]">
                        성별
                    </legend>

                    <div className="grid grid-cols-2 gap-2">
                        {(["남", "여"] as const).map(gender => {
                            const isSelected = genderValue === gender;

                            return (
                                <button
                                    key={gender}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                        onClickChangeGender(gender)
                                    }
                                    className={`
                                        w-full h-11
                                        rounded-lg border
                                        text-sm font-medium
                                        cursor-pointer
                                        transition-colors duration-150

                                        focus-visible:outline-2
                                        focus-visible:outline-offset-2
                                        focus-visible:outline-[#9875a5]

                                        ${isSelected
                                            ? `
                                                border-[#9875a5]
                                                bg-[#f0e3ef]
                                                text-[#69516c]
                                            `
                                            : `
                                                border-[#dfd5e0]
                                                bg-white
                                                text-[#3b2f4a]
                                                hover:bg-[#f8f3f8]
                                            `
                                        }
                                    `}>
                                    {gender === "남" ? "남성" : "여성"}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>
            </div>
        </div>
    );
};