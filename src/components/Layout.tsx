import FooterBrand from '@/components/sections/footer/FooterBrand';
import NavbarFloatingLogo from '@/components/ui/NavbarFloatingLogo';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "About",    "href": "#about"
  },
  {
    "name": "Products",    "href": "#products"
  },
  {
    "name": "Reviews",    "href": "#testimonials"
  },
  {
    "name": "Contact",    "href": "#contact"
  },
  {
    "name": "Hero",    "href": "#hero"
  },
  {
    "name": "Metrics",    "href": "#metrics"
  },
  {
    "name": "Pricing",    "href": "#pricing"
  }
];

  return (
    <StyleProvider buttonVariant="stagger" siteBackground="floatingGradient" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloatingLogo
          logo="FreshBaked"
          logoImageSrc="https://storage.googleapis.com/webild/default/no-image.jpg?id=mw7g6x"
          ctaButton={{
            text: "Order Now",            href: "#contact"}}
          navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterBrand
          brand="FreshBaked Bakery"
          columns={[
            {
              items: [
                {
                  label: "About Us",                  href: "#about"},
                {
                  label: "Menu",                  href: "#products"},
              ],
            },
            {
              items: [
                {
                  label: "Order Online",                  href: "#contact"},
                {
                  label: "Privacy",                  href: "#"},
              ],
            },
          ]}
        />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
