import { BrandMark } from './BrandMark';
import { SiteContent } from '../../data/remixLandingContent';
import { landingLinks } from '../../data/landingContent';

interface FooterProps {
  content: SiteContent['footer'];
  navLinks: SiteContent['nav']['links'];
  socialChannels: SiteContent['socialCommunity']['channels'];
  whatsappChannel: SiteContent['socialCommunity']['whatsappChannel'];
}

export function Footer({
  content,
  navLinks,
  socialChannels,
  whatsappChannel,
}: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#EDE7F6] py-12 sm:py-14">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#901ED4]"
            >
              <BrandMark />
            </a>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-[#777184]">
              {content.description}
            </p>
            <p className="mt-4 text-xs text-[#9A93A8]">
              &copy; {new Date().getFullYear()} AU Toolkit.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-display text-sm font-semibold text-[#252033]">
              {content.navTitle}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#777184]">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-sm font-semibold text-[#252033]">
              {content.legalTitle}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#777184]">
              <li>
                <a
                  href="/privacy"
                  className="transition-colors hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] rounded"
                >
                  {content.privacy}
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="transition-colors hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] rounded"
                >
                  {content.terms}
                </a>
              </li>
              <li>
                <a
                  href={landingLinks.support}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] rounded"
                >
                  {content.support}
                </a>
              </li>
              <li>
                <a
                  href={landingLinks.editor}
                  className="font-medium text-[#7015A8] transition-colors hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] rounded"
                >
                  AU Toolkit Editor &rarr;
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-display text-sm font-semibold text-[#252033]">
              {content.socialTitle}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#777184]">
              {socialChannels.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] rounded"
                  >
                    {channel.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappChannel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] rounded"
                >
                  {whatsappChannel.name}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
