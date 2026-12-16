import AuditCtaBand from '@/components/ui/AuditCtaBand';

type CTABannerProps = {
  title: string;
  description?: string;
  actionLabel: string;
  href?: string;
};

export default function CTABanner({
  title,
  description,
  actionLabel,
  href = '/#audit-form',
}: CTABannerProps) {
  return (
    <AuditCtaBand
      title={title}
      description={description}
      primaryLabel={actionLabel}
      primaryHref={href}
      secondaryLabel={href === '/#audit-form' ? undefined : 'Free SEO Audit'}
      secondaryHref={href === '/#audit-form' ? undefined : '/#audit-form'}
    />
  );
}
