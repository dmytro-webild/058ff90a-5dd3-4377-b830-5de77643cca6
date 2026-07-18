import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarFloatingLogo from "@/components/ui/NavbarFloatingLogo";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarFloatingLogo
                  logo="Bernardo Kayuá"
                  logoImageSrc="https://storage.googleapis.com/webild/users/user_3FXPlZwKL1lDcarkDOTdJ8MCU2f/uploaded-1784351059790-k3uocu59.jpg"
                  navItems={[
                    { name: "Work", href: "#work" },
                    { name: "About", href: "#about" },
                    { name: "Services", href: "#services" },
                    { name: "Contact", href: "#contact" },
                  ]}
                  ctaButton={{ text: "Contact", href: "#contact" }}
                />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterMinimal
                brand="Alexander"
                copyright="© 2026 Bernardo Kayuá. All rights reserved."
                socialLinks={[
                  { icon: "Twitter", href: "#" },
                  { icon: "Linkedin", href: "#" },
                  { icon: "Instagram", href: "#" },
                ]}
              />
    </StyleProvider>
  );
}
