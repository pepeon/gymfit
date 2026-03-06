import React, { FC, useEffect, useMemo, useState } from 'react'
import { useCountdown } from '../hooks';
import clsx from 'clsx';

interface IHeaderProps {
  onTimerEnd: () => void;
}

const Header: FC<IHeaderProps> = ({ onTimerEnd }) => {
  const [offerIsOver, setOfferIsOver] = useState(false);
  const {
    formattedTime,
    secondsLeft,
    start
  } = useCountdown({totalSeconds: 120, onTimerEnd: () => {
    onTimerEnd?.();
    setOfferIsOver(true);
  }});

  const isLittleTimeLeft = useMemo(() => secondsLeft <= 30, [secondsLeft]);

  useEffect(() => {
    start();
  }, []);

  return (    
    <header className="py-[8px] pb-[10px] xs:pb=[12px] fixed top-0 left-0 w-screen z-50 bg-green text-[14px] xs:text-[18px] 3xl:text-[24px] text-center font-semibold">
      <p>Успейте открыть пробную неделю</p>
      <div className={clsx("flex flex-row items-center justify-center gap-[8px] text-[28px] xs:text-[32px] 3xl:text-[40px] font-bold",
        offerIsOver && 'text-white',
        isLittleTimeLeft && !offerIsOver ? 'text-[#FF4E4E]' : 'text-timer',
        isLittleTimeLeft && !offerIsOver && 'animate-ping'
      )}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path className={` ${
          isLittleTimeLeft && !offerIsOver
            ? 'fill-[#FF4E4E]'
            : offerIsOver
            ? 'fill-white'
            : 'fill-timer'
        }`}
          d="M4.99781 0.463683C5.22659 -0.154582 6.10105 -0.15458 6.32983 0.463685L7.44113 3.46694C7.51306 3.66132 7.66632 3.81458 7.8607 3.8865L10.864 4.99781C11.4822 5.22659 11.4822 6.10105 10.864 6.32983L7.8607 7.44113C7.66632 7.51306 7.51306 7.66632 7.44113 7.8607L6.32983 10.864C6.10105 11.4822 5.22659 11.4822 4.99781 10.864L3.8865 7.8607C3.81458 7.66632 3.66132 7.51306 3.46694 7.44113L0.463683 6.32983C-0.154582 6.10105 -0.15458 5.22659 0.463685 4.99781L3.46694 3.8865C3.66132 3.81458 3.81458 3.66132 3.8865 3.46694L4.99781 0.463683Z" fill="white"/>
        </svg>
        {formattedTime}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path className={` ${
          isLittleTimeLeft && !offerIsOver
            ? 'fill-[#FF4E4E]'
            : offerIsOver
            ? 'fill-white'
            : 'fill-timer'
        }`}
          d="M4.99781 0.463683C5.22659 -0.154582 6.10105 -0.15458 6.32983 0.463685L7.44113 3.46694C7.51306 3.66132 7.66632 3.81458 7.8607 3.8865L10.864 4.99781C11.4822 5.22659 11.4822 6.10105 10.864 6.32983L7.8607 7.44113C7.66632 7.51306 7.51306 7.66632 7.44113 7.8607L6.32983 10.864C6.10105 11.4822 5.22659 11.4822 4.99781 10.864L3.8865 7.8607C3.81458 7.66632 3.66132 7.51306 3.46694 7.44113L0.463683 6.32983C-0.154582 6.10105 -0.15458 5.22659 0.463685 4.99781L3.46694 3.8865C3.66132 3.81458 3.81458 3.66132 3.8865 3.46694L4.99781 0.463683Z" fill="white"/>
        </svg>
      </div>
    </header>
  )
}

export default Header;