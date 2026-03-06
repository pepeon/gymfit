"use client";

import Image from "next/image";
import TariffCard from "./components/TariffCard";
import { FormEventHandler, useState } from "react";
import Link from "next/link";
import CheckBox from "./components/CheckBox";
import Header from "./components/Header";
import { TaiffDisount, useGetTariffsQuery } from "./store/api/tariffsApi";

export default function MainPage() {
  const { data: tariffs = [], error, isLoading } = useGetTariffsQuery();
  const [selectedTarrif, setSelectedTarrif] = useState<
    TaiffDisount | undefined
  >();
  const [discountIsApplied, setDiscountIsApplied] = useState<boolean>(true);
  const [checked, setChecked] = useState<boolean>(false);
  const [isFormValid, setIFormValid] = useState<boolean>(true);

  const onSelectHandler = (tariff: TaiffDisount) => {
    setSelectedTarrif(tariff);
  };

  const submitHandler: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    if (!checked) {
      setIFormValid(false);
      return;
    } else {
      setIFormValid(true);
      const defaultTariff = selectedTarrif || tariffs?.[0];
      if (defaultTariff) {
        confirm(
          `Вы уверены что хотите приобрести тариф на "${defaultTariff.period}"?`,
        );
      }
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-[#232829] w-full h-full px-[16px] pb-[20px] 3xl:px-[352px] font-(family-name:--font-montserrat-sans) text-white 3xl:pb-[60px]"
    >
      <Header
        onTimerEnd={() => {
          setDiscountIsApplied(false);
        }}
      />
      <div className="pt-[84px] xs:pt-[105px] 3xl:pt-[153px] font-bold text-[22px]/[110%] xs:text-[24px]/[110%] 3xl:text-[40px] text-primary">
        Выбери подходящий для себя <span className="text-accent">тариф</span>
      </div>
      <div className="flex 3xl:mt-[60px] flex-col 3xl:flex-row 3xl:items-start 3xl:gap-[87px] items-center">
        <div className="mt-[4px] 3xl:pt-[52px] w-[100px] h-auto xs:w-[124px] 3xl:w-[380] xs:mt-0 flex-shrink-1 3xl:flex-shrink-0">
          <Image
            loading="eager"
            src="/assets/gymnast.png"
            alt="gymnast"
            width={380}
            height={767}
            style={{
              objectFit: "cover",
              maskImage:
                "linear-gradient(to bottom, black 80%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 80%, transparent 100%)",
            }}
          />
        </div>
        <div className="flex flex-col gap-[6px] xs:gap-[8px] 3xl:grid 3xl:grid-cols-3">
          {isLoading ? (
            <div className="flex justify-center items-center py-8">
              <div
                className="w-8 h-8 border-4 border-transparent border-t-[#FDB056] rounded-full animate-spin"
                style={{
                  borderTopColor: "#FDB056",
                }}
              />
            </div>
          ) : (
            tariffs?.map((tariff, i) => (
              <TariffCard
                hasDiscount={discountIsApplied}
                className={
                  i === 0
                    ? "3xl:col-span-3 3xl:flex-row 3xl:pt-[34px] 3xl:pr-[80px] 3xl:pb-[30px] 3xl:pl-[122px]"
                    : "3xl:col-span-1 3xl:px-[18px] 3xl:pt-[70px] 3xl:pb-[23px]"
                }
                key={tariff.localId}
                tariff={tariff}
                isActive={
                  selectedTarrif
                    ? selectedTarrif?.localId === tariff.localId
                    : tariffs?.[0]?.localId === tariff.localId
                }
                onSelect={onSelectHandler}
              />
            ))
          )}
          <div className="mt-[4px] 3xl:col-span-2 3xl:mt-[12px]">
            <div className="flex gap-[14px] py-[14px] pl-[20px] pr-[30px] 3xl:py-[18px] 3xl:px-[20px] rounded-[16px] bg-gray">
              <span className="text-accent font-bold text-[20px] 3xl:text-[24px]">
                !
              </span>
              <p className="text-[12px] 3xl:text-[16px]">
                Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
                результат, чем за 1 месяц
              </p>
            </div>
          </div>
          <div className="3xl:col-span-3 flex flex-row items-start gap-[10px] mt-[16px] xs:mt-[24px] 3xl:mt-[30px] text-[12px] 3xl:text-[16px] text-light-gray-secondary">
            <CheckBox
              isValid={isFormValid}
              onChange={(checked) => {
                setChecked(checked);
                setIFormValid(true);
              }}
            />
            <div>
              Я согласен с{" "}
              <Link className="underline" href="/">
                офертой рекуррентных платежей
              </Link>{" "}
              и{" "}
              <Link className="underline" href="/">
                Политикой конфиденциальности
              </Link>
            </div>
          </div>
          <button
            className="3xl:col-span-2 mt-[16px] py-[16px] px-[109px] 3xl:py-[20px] 3xl:px-[127px]
            rounded-[20px] bg-accent text-dark text-[18px] 3xl:text-[20px] font-bold
            cursor-pointer focus:outline-none focus:ring-4 focus:ring-accent/50 active:ring-2"
            type="submit"
          >
            Купить
          </button>
          <div className="mt-[10px] xs:mt-[20px] 3xl:mt-[14px] text-[10px] 3xl:text-[14px] 3xl:grid 3xl:col-span-3 text-light-gray-primary">
            Нажимая кнопку «Купить», Пользователь соглашается на разовое
            списание денежных средств для получения пожизненного доступа к
            приложению. Пользователь соглашается, что данные кредитной/дебетовой
            карты будут сохранены для осуществления покупок дополнительных услуг
            сервиса в случае желания пользователя.
          </div>
        </div>
      </div>
      <div className="mt-[22px] xs:mt-[24px] 3xl:mt-[66px] mb-[16px] p-[10px] 3xl:p-[20px] border border-light-gray rounded-[20px]">
        <div className="py-[10px] px-[18px] text-center 3xl:w-fit border border-light-green rounded-[30px] bg-grey text-[16px] xs:text-[18px] 3xl:text=[28px] text-light-green">
          гарантия возврата 30 дней
        </div>
        <p className="mt-[10px] text-light-gray-secondary text-[13px] xs:text-[14px] 3xl:text-[24px]">
          Мы уверены, что наш план сработает для тебя и ты увидишь видимые
          результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
          деньги в течение 30 дней с момента покупки, если ты не получишь
          видимых результатов.
        </p>
      </div>
    </form>
  );
}
