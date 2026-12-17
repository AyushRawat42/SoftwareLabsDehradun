'use client';

import Link, { type LinkProps } from 'next/link';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { type AnalyticsEventParams, trackEvent } from '@/lib/analytics';

type TrackedLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode;
    eventName?: string;
    eventParams?: AnalyticsEventParams;
  };

export function TrackedLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        if (eventName) {
          trackEvent(eventName, {
            ...eventParams,
            page_path: typeof window !== 'undefined' ? window.location.pathname : undefined,
          });
        }
        onClick?.(e);
      }}
    >
      {children}
    </Link>
  );
}

type TrackedAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  eventName: string;
  eventParams?: AnalyticsEventParams;
};

export function TrackedAnchor({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedAnchorProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(eventName, {
          ...eventParams,
          page_path: typeof window !== 'undefined' ? window.location.pathname : undefined,
        });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
