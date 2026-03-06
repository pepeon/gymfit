import React, { FC } from 'react'
import { clsx } from 'clsx';
import { TaiffDisount } from '../store/api/tariffsApi';

export type Tariff  = {
  id: string;
  period: string;
  price: number;
  full_price: number;
  is_best: boolean;
  text: string;
};

interface ITariffCard {
  tariff: TaiffDisount;
  className?: string | undefined;
  isActive: boolean;
  hasDiscount: boolean;
  onSelect: (tariff: TaiffDisount) => void;
}

const TariffCard: FC<ITariffCard> = ({onSelect, tariff, hasDiscount, isActive = false, className = ''}) => {
  return (
    <div
      onClick={() => onSelect(tariff)}
      style={{
        '--before-content': `"-${tariff.discount}%"`,
        '--after-content': tariff.is_best ? `"хит!"` : '',
        '--discount-margin': tariff.is_best ? "50px" : "28px",
      }  as React.CSSProperties}
      className={clsx(`relative flex flex-row bg-gray gap-[30px] 3xl:gap-[40px] items-center border-[2px]
        ${isActive ? 'border-accent' : 'border-light-gray'} rounded-[20px] p-[20px] pr-[11px]
        cursor-pointer select-none
        before:absolute before:content-(--before-content) before:right-(--discount-margin)
        before:top-[-2px] before:py-[3px] before:px-[6px] before:bg-[#FD5656] before:rounded-b-lg
        before:text-[13px] xs:before:text-[16px] before:font-(family-name:--font-montserrat-sans)

        after:absolute after:content-(--after-content) after:right-[14px] after:top-[6px] after:text-[13px] 3xl:after:text-[22px] xs:before:text-[16px]
        after:text-accent after:font-(family-name:--font-montserrat-sans)`,
        `3xl:flex-col 3xl:before:left-[50px] 3xl:before:right-auto
        3xl:text-[24px]`,
        className
      )}
    >
      <div className="flex flex-col gap-[12px] xs:gap-[16px] whitespace-nowrap">
        <div className="text-primary text-[16px] xs:text-[18px] 3xl:text-[26px]">{tariff.period}</div>
        <div className="relative flex flex-col items-end leading-none">
          <div className={clsx('text-[30px] 3xl:text-[50px] xs:text-[34px] leading-none font-semibold transition-all duration-500 ease-in-out',
          isActive ? "text-accent" : "text-white",
          hasDiscount 
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none display:none'
          )}>{tariff.price} ₽</div>
          <div className={clsx("text-secondary line-through leading-none text-end transition-all duration-500 ease-in-out",
            hasDiscount
              ? 'translate-y-0 scale-100'
              : '-translate-y-[30px] text-white 3xl:-translate-y-[50px] no-underline text-[30px] 3xl:text-[50px] xs:text-[34px] font-semibold  scale-95 pointer-events-none',
            hasDiscount && '!line-through-none'
          )}>{tariff.full_price} ₽</div>
        </div>
      </div>
      <div className={`text-[14px] 3xl:text-[16px] 3xl:${tariff.is_best ? "self-center" : "self-start"}`}>{tariff.text}</div>
    </div>
  )
}

export default TariffCard