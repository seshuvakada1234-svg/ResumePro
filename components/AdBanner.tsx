'use client';
import React from 'react';
interface AdBannerProps {
 adSlot: string;
 adFormat?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
 fullWidthResponsive?: boolean;
 className?: string;
 minHeight?: { mobile: string; desktop: string };
}
// Manual placements require actual numeric AdSense ad-unit IDs.
// Keep placeholders hidden during site review; the root Auto Ads integration is unchanged.
export const AdBanner: React.FC<AdBannerProps> = () => null;
