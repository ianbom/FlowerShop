import Image from "next/image";
import { FaCreditCard, FaRegCalendarCheck, FaRegComments } from "react-icons/fa6";
import { TbTruckDelivery } from "react-icons/tb";
import HeroCarousel from "./HeroCarousel";
import ScrollReveal from "./ScrollReveal";

const products = [
  ["Loving Serenade", "Fresh Flowers - Large", "tulip, lily, roses, gerbera", "Rp 445.000,00", "Large"],
  ["Lovely", "Fresh Flowers - Medium", "tulip, roses, graduation, for girl, birthday", "Rp 285.000,00", "Medium"],
  ["Shakira", "Fresh Flowers - Medium", "tulip, roses, chrysant, graduation, for girl", "Rp 150.000,00", "Medium"],
  ["Snow White", "Fresh Flowers - Medium", "tulip, lily, roses, chrysant, graduation", "Rp 265.000,00", "Medium"],
  ["Lana", "Fresh Flowers - Medium", "tulip, gerbera, gladiol, chrysant", "Rp 100.000,00", "Medium"],
  ["Nara", "Fresh Flowers - Small", "tulip, chrysant, graduation, for girl", "Rp 95.000,00", "Small"],
  ["Joy", "Fresh Flowers - Small", "tulip, chrysant, peacock, graduation", "Rp 75.000,00", "Small"],
  ["Blushing Lady", "Fresh Flowers - Medium", "tulip, lily, chrysant, gerbera", "Rp 145.000,00", "Medium"],
  ["Simple Pink Rose", "Fresh Flowers - Single Flower", "tulip, roses", "Rp 95.000,00", "Single Flower"],
  ["Single Gerbera", "Fresh Flowers - Single Flower", "tulip, gerbera", "Rp 18.000,00", "Single Flower"],
  ["Blue Sky", "Fresh Flowers - Small", "tulip, gerbera, chrysant, graduation", "Rp 165.000,00", "Small"],
  ["Kode C - 10 Tangkai Mawar P...", "Round Roses Bouquet -", "tulip, roses", "Rp 285.000,00", "Medium"],
  ["Kode A - 5 Tangkai Mawar da...", "Round Roses Bouquet -", "tulip, roses, daisy", "Rp 175.000,00", "Medium"],
  ["Pure White", "Fresh Flowers - Medium", "tulip, lily, sedap malam, gompi, graduation", "Rp 150.000,00", "Medium"],
  ["Always Yours", "Fresh Flowers - Medium", "tulip, hydrangea, gerbera, roses, gompi, graduation", "Rp 245.000,00", "Medium"],
  ["Small Baby Doll", "Fresh Flowers - Small", "tulip, chrysant, graduation", "Rp 90.000,00", "Small"],
];

const productImages = [
  "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1596438459194-f275f413d6ff?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1531120364508-a6b656c3e78d?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1518709779341-56cf4535e94b?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1495231916356-a86217efff12?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=700&h=840&q=85",
  "https://images.unsplash.com/photo-1558350315-8aa00e8e4590?auto=format&fit=crop&w=700&h=840&q=85",
];

const dailyFlowerImage = "https://images.unsplash.com/photo-1567696153798-9111f9cd3d0d?auto=format&fit=crop&w=900&h=620&q=85";
const stepsImage = "https://images.unsplash.com/photo-1523224042829-4731dd15a3bb?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const services = [
  ["Easy Payment", "Multiple secure payment options for a smooth and worry-free checkout."],
  ["Easy Delivery", "Fast, reliable, and on-time delivery--your flowers arrive fresh, every time."],
  ["Open Daily", "We are here for you every day, ready to brighten any moment with blooms."],
  ["Help With The Selections", "Need guidance? Our floral experts are happy to help you pick the perfect bouquet."],
];

const serviceIcons = [FaCreditCard, TbTruckDelivery, FaRegCalendarCheck, FaRegComments];

const occasions = ["Gift", "Graduation", "Anniversary", "Grand Opening", "For Mom", "For Girl", "Mother's Day", "See More"];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-title-wrap">
      <h2 className="section-title">{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <header className="site-header">
        <div className="navbar">
          <div className="navbar-inner">
            <div className="mini-logo">webflorist</div>
            <nav className="nav-menu" aria-label="Main navigation">
              <a className="nav-link active" href="#">Home</a>
              <a className="nav-link" href="#">Product</a>
              <a className="nav-link" href="#">Class</a>
              <a className="nav-link" href="#">Blogs</a>
              <a className="nav-link" href="#">About Us</a>
            </nav>
            <a href="#" className="contact">Contact Admin</a>
          </div>
        </div>
      </header>

      <main>
        <HeroCarousel />

        <section className="best-sellers section js-reveal">
          <div className="container">
            <SectionTitle>Best Sellers</SectionTitle>
            <div className="product-grid">
              {products.map((product, index) => (
                <article className="product-card js-reveal-product" key={product[0]}>
                  <div className="product-image-wrap">
                    <Image
                      className="product-image"
                      src={productImages[index]}
                      alt={product[0]}
                      width={350}
                      height={420}
                    />
                    <span className="product-badge"><i />{product[4]}</span>
                    {index === 12 ? <span className="corner-sale">sale</span> : null}
                  </div>
                  <h3 className="product-name">{product[0]}</h3>
                  <p className="product-kind">{product[1]}</p>
                  <p className="product-description">Tag - {product[2]}</p>
                  <p className="product-price">{product[3]}</p>
                  <a className="btn-outline product-button" href="#">Order Now</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="service-section">
          <div className="container service-grid">
            <div>
              <h2 className="service-heading">Making Special<br />Moments Super Easy!</h2>
              <p className="soft-copy">Designed to give you a fast, easy, and satisfying flower shopping experience.</p>
            </div>
            <div className="service-items">
              {services.map((service, index) => (
                <div className="service-item" key={service[0]}>
                  <span className="service-icon" aria-hidden="true">
                    {(() => {
                      const Icon = serviceIcons[index];
                      return <Icon />;
                    })()}
                  </span>
                  <h3>{service[0]}</h3>
                  <p>{service[1]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="promo-section js-reveal">
          <div className="container promo-grid">
            <div className="daily-image">
              <Image src={dailyFlowerImage} alt="Fresh daily flower bouquet from Unsplash" width={900} height={620} />
            </div>
            <div className="promo-copy">
              <h2>Daily Flowers</h2>
              <p>
                Fresh Picks, Every Single Day -- We hand-select and arrange fresh blooms daily to bring you beautiful,
                ready-to-order bouquets that match the mood, season, or latest floral trends. Whether you&apos;re celebrating
                something special or just want to brighten someone&apos;s day, our Daily Flowers are the perfect grab-and-go
                option--fresh, fast, and always stunning.
              </p>
              <a className="btn-outline wide" href="#">See More</a>
            </div>
          </div>
        </section>

        <section className="occasion-section js-reveal">
          <div className="container occasion-grid">
            <div>
              <h2>By Occasions</h2>
              <p>
                Finding the perfect flowers just got easier. Each bouquet is designed to match the mood and meaning of
                the occasion, helping you express your feelings with beauty and ease. Whatever the moment, we&apos;ve got the
                flowers to make it memorable.
              </p>
            </div>
            <div className="occasion-list">
              {occasions.map((item) => (
                <a href="#" className={item === "See More" ? "occasion-item active" : "occasion-item"} key={item}>
                  {item}
                  {item === "See More" ? <span>⊕</span> : null}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="steps-section js-reveal">
          <div className="container steps-grid">
            <Image className="steps-art" src={stepsImage} alt="Florist preparing flowers from Unsplash" width={520} height={520} />
            <div>
              <h2>Simple Steps to Order Your Flowers</h2>
              <p>
                Ordering flowers with us is quick, simple, and stress-free. Choose your favorite bouquet, fill in the
                delivery details, and complete your payment -- done! We&apos;ll take care of the rest and deliver your flowers
                fresh and on time.
              </p>
              <a className="btn-outline wide" href="#">How To Order?</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer js-reveal">
        <div className="container footer-grid">
          <div>
            <div className="footer-mark">webflorist</div>
            <p className="footer-lead">
              Modern flower shop for fresh bouquets, daily flowers, graduation gifts, and special moments in Surabaya.
            </p>
            <h3>Customer Service</h3>
            <div className="footer-actions"><a href="#">Chat us on Whatsapp</a><a href="#">Send us an Email</a></div>
          </div>
          <div className="footer-columns">
            <div>
              <h3>Menu</h3>
              <a href="#">Home</a><a href="#">Product</a><a href="#">Class</a><a href="#">Blog</a><a href="#">About Us</a>
            </div>
            <div>
              <h3>Follow Us</h3>
              <a href="#">Instagram</a><a href="#">TikTok</a><a href="#">WhatsApp</a>
            </div>
          </div>
          <div>
            <h3>Visit Our Store At</h3>
            <p>Sukolilo, Surabaya, East Java, Indonesia</p>
            <div className="footer-hours">
              <span>Mon-Sat</span><strong>08:00-21:00</strong>
              <span>Sunday</span><strong>08:00-16:00</strong>
            </div>
          </div>
        </div>
        <p className="copyright">©2026 - WebFlorist</p>
      </footer>
    </>
  );
}
