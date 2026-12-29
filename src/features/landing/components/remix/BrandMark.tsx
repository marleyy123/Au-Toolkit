import { AuBrand } from '../../../../components/AuBrand';

interface BrandMarkProps {
  inverted?: boolean;
  compactOnMobile?: boolean;
}

export function BrandMark({ inverted = false, compactOnMobile = false }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 ${
        compactOnMobile ? 'gap-1.5 sm:gap-2.5' : 'gap-2.5'
      }`}
    >
      <AuBrand
        className={`shrink-0 leading-none ${
          compactOnMobile ? 'text-2xl sm:text-[28px]' : 'text-[28px]'
        } ${inverted ? 'text-white' : ''}`}
      />
      <span
        className={`font-display font-bold tracking-tight ${
          compactOnMobile ? 'text-[13px] sm:text-lg' : 'text-lg'
        } ${inverted ? 'text-white' : 'text-[#252033]'}`}
      >
        AU Toolkit
      </span>
    </span>
  );
}
