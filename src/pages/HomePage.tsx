import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricsMediaCards from '@/components/sections/metrics/MetricsMediaCards';
import PricingMediaCards from '@/components/sections/pricing/PricingMediaCards';
import TestimonialColumnMarqueeCards from '@/components/sections/testimonial/TestimonialColumnMarqueeCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardCarousel
      tag="Daily Freshness"
      title="FreshBaked Goodness, Delivered Daily"
      description="Handcrafted pastries, artisan breads, and custom cakes made from the finest ingredients. Order online or visit us in-store."
      primaryButton={{
        text: "Order Now",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Menu",
        href: "#products",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/freshly-baked-cinnamon-rolls-apples_23-2152005137.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/soft-bun-roll_1388-210.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-male-baker-holding-knead-dough-hand-wooden-table_23-2147926680.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-morning-pastry-coffee-display-traditional-city-cafe_613910-18517.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/rye-sliced-bread-table_1112-1246.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/unhealthy-snacks-grey-concrete_114579-3850.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="Our Artisan Journey"
      descriptions={[
        "Founded on a passion for real, wholesome ingredients, our bakery brings the time-honored traditions of artisan baking to your table.",
        "Every loaf of bread and delicate pastry is handcrafted daily, ensuring that you always experience the freshest quality that defines our commitment to excellence.",
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="products" data-section="products">
    <SectionErrorBoundary name="products">
          <FeaturesRevealCardsBento
      tag="Our Specialties"
      title="Fresh Baked Goodness"
      description="Explore our wide range of handcrafted bakery items."
      items={[
        {
          title: "Sourdough",
          description: "Our signature tangy fermented loaf.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-breads-as-cob-sandwich-bread-bagel-sliced-rye-white-breads-maroon-background-with-copy-space_141793-5772.jpg",
        },
        {
          title: "Croissants",
          description: "Buttery, flaky perfection.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-croissant-with-eggs-fresh-avocadoes-parchment-paper_181624-32953.jpg",
        },
        {
          title: "Cupcakes",
          description: "Sweet treats for every mood.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/chocolate-muffin-with-chocolate-sauce-side-view_141793-2342.jpg",
        },
        {
          title: "Fruit Tarts",
          description: "Seasonal fruit on crispy crust.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/vanilla-pie-isolated-rustic-wooden-platter_114579-33677.jpg",
        },
        {
          title: "Cinnamon Rolls",
          description: "Soft dough with warm spice.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-closeup-shot-delicious-nut-snails-with-coffee-cappuccino-white-wood-table_181624-45905.jpg",
        },
        {
          title: "Custom Cakes",
          description: "Made for your special day.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/female-confectioner-with-chocolate-cake-pastry-shop_23-2150360214.jpg",
        },
        {
          title: "Baguettes",
          description: "Crusty and classic loaf.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-black-baguette-plaid-cloth-wooden-background_141793-11567.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialColumnMarqueeCards
      tag="Customer Stories"
      title="What Our Neighbors Say"
      description="Hear why our community loves our fresh bakes."
      testimonials={[
        {
          name: "Sarah Miller",
          role: "Local Professional",
          quote: "The best sourdough I've found in years!",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-strawberry-cheesecake_158595-688.jpg",
        },
        {
          name: "Mark Chen",
          role: "Foodie",
          quote: "The croissants are genuinely buttery perfection.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-working-bakery_23-2150273239.jpg",
        },
        {
          name: "Elena Rodriguez",
          role: "Event Planner",
          quote: "Our office loves the bulk pastry orders.",
          imageSrc: "http://img.b2bpic.net/free-photo/mutual-creative-work-young-beautiful-couple-casual-clothes-aprons-people-creating-bowl-pottery-wheel-clay-studio_1157-40140.jpg",
        },
        {
          name: "David Smith",
          role: "Happy Parent",
          quote: "The birthday cake was a huge hit at home.",
          imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-queer-couples-celebrating-birthday_23-2149668006.jpg",
        },
        {
          name: "Julie Adams",
          role: "Baking Enthusiast",
          quote: "Absolutely top-tier quality every single time.",
          imageSrc: "http://img.b2bpic.net/free-photo/adult-bearded-man-having-breakfast-cafe-sitting-table-front-generic-laptop-looking-with-smile-while-messaging-friends-via-social-networks-enjoying-free-wi-fi_273609-6594.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsMediaCards
      tag="Our Impact"
      title="Bakery By Numbers"
      description="Sharing the joy of fresh baking."
      metrics={[
        {
          value: "500+",
          title: "Loaves Daily",
          description: "Baked with heart.",
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-bread-bakery-ingredients-with-rolling-pin-wooden-background_23-2147872582.jpg",
        },
        {
          value: "1.2k",
          title: "Happy Customers",
          description: "Served locally.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girls-buys-buns-bakery_1157-24685.jpg",
        },
        {
          value: "15",
          title: "Years Baking",
          description: "Heritage of taste.",
          imageSrc: "http://img.b2bpic.net/free-photo/italian-food-decoration-with-bread-eggs-pasta_23-2147686565.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingMediaCards
      tag="Subscriptions & Orders"
      title="Choose Your Favorites"
      description="Simple ways to get fresh bread daily."
      plans={[
        {
          tag: "Daily Freshness",
          price: "$45",
          period: "/month",
          features: [
            "Daily Sourdough",
            "Weekly Baguette",
          ],
          primaryButton: {
            text: "Subscribe",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-delicious-sweets-tray_23-2149192064.jpg",
        },
        {
          tag: "Celebration",
          price: "$80",
          period: "/event",
          features: [
            "Custom Cake",
            "Dessert Platter",
          ],
          primaryButton: {
            text: "Cater Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/served-bar-table-variety-sweets-like-tiramisu-eclairs-cupcakes_8353-10504.jpg",
        },
        {
          tag: "Breakfast",
          price: "$25",
          period: "/box",
          features: [
            "4 Croissants",
            "4 Muffins",
          ],
          primaryButton: {
            text: "Order Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/colorful-cookies-box_1232-559.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="Learn More"
      title="Common Bakery Questions"
      description="Everything you need to know about our fresh goods."
      items={[
        {
          question: "Do you offer vegan options?",
          answer: "Yes, we have a growing selection of plant-based pastries.",
        },
        {
          question: "Can I place a custom order?",
          answer: "Absolutely! Contact us at least 48 hours in advance for cake designs.",
        },
        {
          question: "Do you offer delivery?",
          answer: "We provide local delivery for bulk orders within a 5-mile radius.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-whole-crusty-bread-bowl-flour-with-knife-cutting-board-wooden-background_141793-20755.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Contact Us"
      text="Ready for some freshly baked goodness? Visit us today or place your order online for pickup."
      primaryButton={{
        text: "Call to Order",
        href: "tel:5550123",
      }}
      secondaryButton={{
        text: "Get Directions",
        href: "#",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
