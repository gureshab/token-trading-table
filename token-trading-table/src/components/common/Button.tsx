"use client";

import React, { forwardRef } from "react";
import { ButtonProps } from "@/interfaces/buttonProps";
import { useRouter } from "next/navigation";

const Button = forwardRef<HTMLButtonElement, ButtonProps & { flash?: boolean }>(
  (
    {
      label,
      onClick,
      htmlType = "button",
      disabled = false,
      icon,
      redirectUrl,
      className,
      flash = false,
    },
    ref
  ) => {
    const router = useRouter();

    const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
      event.preventDefault();
      
      if (redirectUrl) {
        if (redirectUrl.startsWith('#')) {
          const element = document.querySelector(redirectUrl) as HTMLElement;
          if (element) {
            const headerHeight = 80; 
            const elementPosition = element.offsetTop - headerHeight;
            window.scrollTo({
              top: elementPosition,
              behavior: 'smooth'
            });
          }
        } else if (redirectUrl.startsWith('/#')) {
          const hash = redirectUrl.substring(1); 
          
          if (window.location.pathname === '/') {
            const element = document.querySelector(hash) as HTMLElement;
            if (element) {
              const headerHeight = 80; 
              const elementPosition = element.offsetTop - headerHeight;
              window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
              });
            }
          } else {
            router.push(redirectUrl);
            sessionStorage.setItem('scrollToHash', hash);
          }
        } else if (redirectUrl.startsWith('http') || redirectUrl.startsWith('//')) {
          // External link — open in new tab safely
          if (typeof window !== 'undefined') {
            window.open(redirectUrl, '_blank', 'noopener,noreferrer');
          }
        } else {
          router.push(redirectUrl);
        }
      }
      
      if (onClick) {
        onClick(event);
      }
    };

    return (
      <button
        ref={ref}
        type={htmlType}
        onClick={handleClick}
        disabled={disabled}
        className={`${className} ${flash ? 'relative overflow-hidden group' : ''}`}
      >
        {flash ? (
          <>
            <span className="relative z-10">{label}</span>
            <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
          </>
        ) : (
          <>
            {label}
            {icon && <span>{icon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
