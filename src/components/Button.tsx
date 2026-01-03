// src\components\Button.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import clsx from 'clsx';

type ButtonSize = 'sm' | 'md' | 'lg' | 'normal';
type ButtonWidth = 'auto' | 'full' | 'normal';
type ButtonColor = 'primary' | 'outline' | 'ghost' | 'normal';

type Props = {
  isLink?: string;
  isNextLink?: string;
  isIconType?: boolean;
  isTextType?: boolean;
  size?: ButtonSize;
  width?: ButtonWidth;
  color?: ButtonColor;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  content?: React.ReactNode;
  children?: React.ReactNode;
  onClick?:
    | React.MouseEventHandler<HTMLButtonElement>
    | React.MouseEventHandler<HTMLAnchorElement>;
  disabled?: boolean;
};

function buildClassName(props: Props) {
  return clsx(
    'inline-flex items-center justify-center gap-2 rounded-full text-sm transition',
    'border border-transparent',
    props.isTextType &&
      'bg-transparent p-0 text-[hsl(var(--btn-fg))] hover:underline',
    !props.isTextType &&
      props.color === 'outline' &&
      'border-[hsl(var(--border))] hover:bg-[hsl(var(--accent))]',
    !props.isTextType &&
      props.color !== 'outline' &&
      'bg-[hsl(var(--btn-bg))] text-[hsl(var(--btn-fg))] hover:bg-[hsl(var(--stt-bg-hover))]',
    props.isIconType && 'h-10 w-10 p-0',
    props.size === 'sm' && 'h-8 px-3',
    props.size === 'md' && 'h-10 px-4',
    props.size === 'lg' && 'h-12 px-5',
    props.width === 'full' && 'w-full',
    props.disabled && 'opacity-50 cursor-not-allowed',
    // props.className
  );
}

export default function Button(props: Props) {
  const {
    isLink,
    isNextLink,
    type = 'button',
    icon,
    content,
    children,
    onClick,
    disabled,
  } = props;

  const className = buildClassName(props);
  const inner = (
    <>
      {icon}
      {content}
      {children}
    </>
  );

  /** a */
  if (isLink) {
    const node = (
      <a
        href={isLink}
        className={className}
        onClick={
          disabled
            ? undefined
            : (onClick as React.MouseEventHandler<HTMLAnchorElement>)
        }
        aria-disabled={disabled}
      >
        {inner}
      </a>
    );

    return node;
  }

  /** next/link */
  if (isNextLink) {
    const node = (
      <Link
        href={isNextLink}
        className={className}
        aria-disabled={disabled}
        onClick={
          disabled
            ? undefined
            : (onClick as React.MouseEventHandler<HTMLAnchorElement>)
        }
      >
        {inner}
      </Link>
    );

    return node;
  }

  /** button */
  const node = (
    <button
      type={type}
      className={className}
      onClick={
        onClick as React.MouseEventHandler<HTMLButtonElement> | undefined
      }
      disabled={disabled}
    >
      {inner}
    </button>
  );

  return node;
}
