
import Image from 'next/image';
import Breadcrumb from "../../components/Breadcrumb";
import Link from 'next/link';
import CTASection from '../../components/common/CTASection';
import WhatsAppFloatingButton from '../../components/common/WhatsAppFloatingButton';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Best Metal Cutting Wheel Manufacturers in India 2026 | Purchase Junction',
    description:
        'Purchase Junction is a leading Metal Cutting Wheel Manufacturers in India. We are trusted Suppliers, Dealers, and Distributors in India. Visit now!',
    keywords:
        'Metal Cutting Wheel Manufacturers in India, metal cutting wheel 4 inch, grinding wheel 4 inch, Metal Cutting Wheel 7 Inch, Metal Cutting Wheel 14 inch, Heavy duty metal cutting wheel, Metal cutting wheel for angle grinder, Metal cutting wheel material, cut off wheel cutting disc, Buy Cutoff & Chopsaw Wheels, Cut-Off Wheels for Metal & Steel Cutting, Metal Cutting Wheel Suppliers in India, Metal Cutting Wheel Dealers in India¸ Metal Cutting Wheel Distributors in India, Metal Cutting Wheel Traders in India, Metal Cutting Wheel Stockist in India, Metal Cutting Wheel in India',
    alternates: {
        canonical: 'https://www.purchasejunction.com/metal-cutting-wheel-manufacturers-in-india',
    },
};


export default function Page() {
    const products = [
        {
            id: "MTE=",
            name: "A 24 Extra Kronenflex® cutting-off wheels for Metals",
            category: "Cutting-off wheels",
            image: "/uploads/product/2024-10-01T12-32-17.810Z kt_a24ex.jpg",
            price: 120.6,
            oldPrice: 180,
        },
        {
            id: "MzU=",
            name: "A 960 TZ Special Kronenflex® cutting-off wheels for Stainless steel, Steel",
            category: "Cutting-off wheels",
            image: "/uploads/product/2024-11-23T08-57-00.908Z kt_a960tz_box.jpg",
            price: 192.96,
            oldPrice: 288,
        },
        {
            id: "MTI=",
            name: "A 24 TZ Special Kronenflex® cutting-off wheels for Stainless steel",
            category: "Cutting-off wheels",
            image: "/uploads/product/2024-10-01T12-36-02.338Z kt_a24tzsp.jpg",
            price: 284.08,
            oldPrice: 424,
        },
        {
            id: "MzY=",
            name: "A 24 R Supra Kronenflex® cutting-off wheels for Steel",
            category: "Cutting-off wheels",
            image: "/uploads/product/2024-11-23T09-06-32.217Z kt_a24rsu.jpg",
            price: 144.72,
            oldPrice: 216,
        },
    ];
    return (
        <>
            <Breadcrumb
                title="Metal Cutting Wheel"
                pageName="Metal Cutting Wheel"
                url="/images/aboutus.jpg"
            />

            <div className="mcw-page">
                <div className="mcw-container">
                    <div>
                        <h1 className="mcw-main-title" aria-label="Metal Cutting Wheel Manufacturers in India">
                            Best Metal Cutting Wheel Manufacturers in India 2026 | Purchase Junction
                        </h1>
                        {/* Intro Section (keeps exact same look as before) */}
                        <section className="mcw-intro">
                            {/* LEFT: IMAGE - Simple approach */}
                            <div className="mcw-intro-image">
                                <Image
                                    src="/metal-cutting-wheel.jpeg"
                                    alt="Metal Cutting Wheel Manufacturers in India | Purchase Junction"
                                    title="Metal Cutting Wheel Manufacturers in India"
                                    width={500}
                                    height={320}
                                    sizes="(max-width: 768px) 100vw, 500px"
                                    priority
                                    style={{
                                        height: "auto",
                                        width: "100%",
                                        display: "block",
                                        objectFit: "cover",
                                        borderRadius: "8px"
                                    }}
                                />
                                {/* CTA Section at bottom of page */}
                                <CTASection />

                                {/* Floating buttons (whatsapp + call) */}
                                <WhatsAppFloatingButton />
                            </div>

                            {/* RIGHT: TEXT */}
                            <div className="mcw-intro-text">
                                <p className="mcw-intro-para">
                                    Purchase Junction is a leading Metal Cutting Wheel manufacturers, suppliers, dealers, distributors, stockist, exporters in India, offering advanced and reliable Metal Cutting Wheel products designed to meet modern industrial and fabrication needs.
                                </p>

                                <p className="mcw-intro-para">
                                    Our product range is developed with a deep understanding of cutting accuracy, operator safety, machine compatibility, and long service life. With continuous upgrades in bonding technology and abrasive science, our metal cutting solutions support both traditional workshops and advanced automated manufacturing units across India.
                                </p>

                                <p className="mcw-intro-para">
                                    A Metal Cutting Wheel is no longer just a consumable tool; it is a performance-driven component that directly impacts productivity, finish quality, and operational cost. From compact workshops to heavy industrial plants, our wheels are engineered to handle diverse metals, thicknesses, and cutting speeds with consistency.
                                </p>
                            </div>
                        </section>


                        {/* Types Section */}
                        <div className="mcw-section ">
                            <h2 className="mcw-section-title">Types of Metal Cutting Wheel</h2>
                            <p className="mcw-section-intro">
                                A well-known Metal Cutting Wheel Manufacturers in India, we are providing the best quality Metal Cutting Wheel such as:
                            </p>

                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    1. Metal Cutting Wheel – Size-B ased Range
                                </h3>

                                <p className="mcw-intro-para">
                                    The metal cutting wheel 4 inch and grinding wheel 4 inch are widely used for precision
                                    cutting in compact angle grinders where control and fine finishing matter.
                                    For mid-range industrial tasks, Metal Cutting Wheel 7 Inch provides a balance of depth
                                    and speed with reduced vibration. For large-scale fabrication and infrastructure work,
                                    Metal Cutting Wheel 14 inch is preferred due to its high cutting capacity and thermal stability.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    2. Application-Specific Cutting Wheels
                                </h3>

                                <p className="mcw-intro-para">
                                    Heavy duty metal cutting wheel options are developed for continuous cutting in high-load environments such as structural steel yards. A specialized Metal cutting wheel for angle grinder ensures optimal RPM matching and reduced kickback during handheld operations. Variants like metal cutting wheel for grinder and metal cutting wheel angle grinder are optimized for ergonomic use and extended duty cycles.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    3. Material-Oriented Cutting Wheels
                                </h3>

                                <p className="mcw-intro-para">
                                    Metal cutting wheel material has evolved to include reinforced resin bonds and advanced abrasive grains for cleaner cuts. Options such as diamond metal cutting wheel and carbide metal cutting wheel are designed for high hardness metals and long operational life. Purpose-built variants like metal cutting wheel for aluminum reduce clogging and deliver smoother edge quality.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    4. Tool-Specific Cutting Wheels
                                </h3>

                                <p className="mcw-intro-para">
                                    Die grinder metal cutting wheel products support micro-cutting and precision detailing in mold and toolmaking industries. A metal cutting wheel for drill is engineered for controlled straight cuts where traditional grinders cannot reach. For hobbyists and fine detailing, the best dremel metal cutting wheel delivers clean results with minimal heat buildup.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    5. Saw and Chop-Based Cutting Wheels
                                </h3>

                                <p className="mcw-intro-para">
                                    Cut off wheel cutting disc solutions are widely used in industrial chop saws for fast and accurate sectioning. Metal cutting disc chop saw products are reinforced to handle high torque and continuous duty cycles. Buyers looking to Buy Cutoff & Chopsaw Wheels often choose Cut-Off Wheels for Metal & Steel Cutting that meet international safety standards.
                                </p>
                            </div>

                        </div>

                        {/* Product */}
                        <div className="mcw-section">
                            <div
                                className="products-view__list products-list"
                                data-layout="grid-5-full"
                                data-with-features="false"
                                style={{ display: "flex", justifyContent: "center" }}
                            >
                                <div className="products-list__body">

                                    {products.map((product) => (
                                        <div
                                            key={product.id}
                                            className="products-list__item products-list__item--wide"
                                        >
                                            <div className="product-card product-card--layout--grid product-card--size--nl">

                                                {/* Image */}
                                                <div className="product-card__image product-image">
                                                    <Link href={`/shop/products/${product.id}`}>
                                                        <div className="product-image__body">
                                                            <Image
                                                                src={product.image}
                                                                alt={product.name}
                                                                width={3000}
                                                                height={2000}
                                                                loading="lazy"
                                                                decoding="async"
                                                                className="product-image__img"
                                                                style={{ width: "100%", height: "100%" }}
                                                            />
                                                        </div>
                                                    </Link>
                                                </div>

                                                {/* Info */}
                                                <div className="product-card__info">
                                                    <div className="product-card__name">
                                                        <Link href={`/shop/products/${product.id}`}>
                                                            {product.name}
                                                        </Link>
                                                    </div>

                                                    <div className="product-card__rating">
                                                        <div className="product-card__rating-legend">
                                                            {product.category}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Actions */}
                                                <div className="product-card__actions">
                                                    <div className="product-card__actions-inner">

                                                        <div className="product-card__price">
                                                            <div className="product-card__prices">
                                                                <span className="product-card__new-price">
                                                                    ₹{product.price.toFixed(2)}
                                                                </span>{" "}
                                                                <span className="product-card__old-price">
                                                                    ₹{product.oldPrice.toFixed(2)}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="product-card__buttons">
                                                            <Link href={`/shop/products/${product.id}`}>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary product-card__addtocart btn-sm"
                                                                >
                                                                    View Details
                                                                </button>
                                                            </Link>
                                                        </div>

                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    ))}

                                </div>
                            </div>
                        </div>



                        {/* Technical Specifications */}
                        <div className="mcw-section">
                            <h2 className="mcw-section-title">Technical Specifications</h2>

                            <table className="mcw-spec-table">
                                <tbody>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Wheel Diameter</b></td>
                                        <td className="mcw-table-value">100 mm / 115 mm / 125 mm</td>
                                    </tr>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Wheel Thickness</b></td>
                                        <td className="mcw-table-value">1.0 mm – 3.0 mm</td>
                                    </tr>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Bore Size</b></td>
                                        <td className="mcw-table-value">16 mm / 22.23 mm</td>
                                    </tr>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Abrasive Material</b></td>
                                        <td className="mcw-table-value">Aluminum Oxide</td>
                                    </tr>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Grit Size</b></td>
                                        <td className="mcw-table-value">24 – 60</td>
                                    </tr>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Maximum Speed</b></td>
                                        <td className="mcw-table-value">Up to 13,300 RPM</td>
                                    </tr>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Operating Speed</b></td>
                                        <td className="mcw-table-value">80 m/s</td>
                                    </tr>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Bond Type</b></td>
                                        <td className="mcw-table-value">Resin Bonded</td>
                                    </tr>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-label"><b>Application Material</b></td>
                                        <td className="mcw-table-value">Mild Steel, Stainless Steel</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        {/* Features Section */}
                        <div className="mcw-section ">
                            <h2 className="mcw-section-title">Features of Metal Cutting Wheel</h2>
                            <p className="mcw-section-intro">
                                One of the leading Metal Cutting Wheel Suppliers in India, our all-types of Metal Cutting Wheel are included with new technological formulations such as:
                            </p>

                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    1. Advanced Abrasive Technology
                                </h3>

                                <p className="mcw-intro-para">
                                    Modern Metal Cutting Wheel designs now use engineered abrasive grains that fracture evenly for consistent sharpness. This reduces cutting force and improves efficiency across materials like steel, aluminum, and alloys. Such technology ensures compatibility with products similar to metal cutting blade bunnings and metal cutting wheel ace hardware standards.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    2. Enhanced Safety and Stability
                                </h3>

                                <p className="mcw-intro-para">
                                    Reinforced fiberglass mesh layers improve wheel strength and operator safety at high RPM. Reduced vibration technology minimizes user fatigue and enhances cutting accuracy. These features are critical in best metal cutting wheel for grinder applications where control is essential.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    3. Heat and Wear Resistance
                                </h3>

                                <p className="mcw-intro-para">
                                    Advanced bonding systems allow the wheel to withstand extreme temperatures without losing structural integrity. This extends wheel life even in continuous industrial cutting operations. The result is performance comparable to bunnings metal cutting wheel products used globally.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    4. Multi-Tool Compatibility
                                </h3>

                                <p className="mcw-intro-para">
                                    Our wheels are designed for compatibility with grinders, chop saws, and specialized tools. This includes metal brake cutting wheel applications where precision edge control is needed. Compatibility also extends to metal grinding wheel brush systems used for finishing tasks.
                                </p>
                            </div>
                        </div>

                        {/* Benefits Section */}
                        <div className="mcw-section ">
                            <h2 className="mcw-section-title">Benefits of Metal Cutting Wheel</h2>
                            <p className="mcw-section-intro">
                                These all types of new Metal Cutting Wheel gives various types of benefits such as:
                            </p>

                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    1. Improved Cutting Speed
                                </h3>

                                <p className="mcw-intro-para">
                                    Advanced formulations allow faster material removal with fewer passes. This improves workflow efficiency in fabrication shops and production units. Faster cutting also reduces power consumption and machine wear.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    2. Superior Cut Finish
                                </h3>

                                <p className="mcw-intro-para">
                                    Cleaner cuts reduce the need for secondary grinding or polishing. This is especially valuable in applications using the best metal cutting wheel and best metal cutting wheel for grinder. Improved finish quality directly impacts assembly accuracy and aesthetics.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    3. Cost Efficiency Over Time
                                </h3>

                                <p className="mcw-intro-para">
                                    Longer wheel life means fewer replacements and lower downtime. Reduced heat generation minimizes damage to tools and workpieces. This makes the wheel a cost-effective choice for both small workshops and large industries.
                                </p>
                            </div>
                            <div className="mcw-bullet-section">
                                <h3 className="mcw-subtitle">
                                    4. Versatility Across Materials
                                </h3>

                                <p className="mcw-intro-para">
                                    From mild steel to aluminum and specialty alloys, one wheel can handle multiple tasks. Specialized versions such as metal cutting wheel for aluminum prevent material loading. This versatility simplifies inventory management for workshops.
                                </p>
                            </div>
                        </div>

                        {/* Applications Section */}
                        <div className="mcw-section">
                            <h2 className="mcw-section-title">
                                Applications of Metal Cutting Wheel
                            </h2>

                            <p className="mcw-section-intro">
                                Being the best Metal Cutting Wheel dealers in India, our all types of Metal Cutting Wheel are included with new feature and highly used in multiple applications such as:
                            </p>

                            <table className="mcw-spec-table">
                                <thead>
                                    <tr className="mcw-table-row">
                                        <th className="mcw-table-label">Segment</th>
                                        <th className="mcw-table-label">Typical Applications</th>
                                        <th className="mcw-table-label">Common Wheel Types</th>
                                        <th className="mcw-table-label">Key Benefit</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-value" data-label="Segment">
                                            Industrial Fabrication & Manufacturing
                                        </td>

                                        <td className="mcw-table-value" data-label="Typical Applications">
                                            Steel fabrication, machinery, infrastructure
                                        </td>

                                        <td className="mcw-table-value" data-label="Common Wheel Types">
                                            High-performance, automated-line wheels
                                        </td>

                                        <td className="mcw-table-value" data-label="Key Benefit">
                                            Continuous cutting, low wear
                                        </td>
                                    </tr>


                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-value" data-label="Segment">
                                            Automotive &amp; Engineering Workshops
                                        </td>
                                        <td className="mcw-table-value" data-label="Typical Applications">
                                            Chassis, exhausts, precision components
                                        </td>
                                        <td className="mcw-table-value" data-label="Common Wheel Types">
                                            Die grinder wheels, drill-mounted wheels
                                        </td>
                                        <td className="mcw-table-value" data-label="Key Benefit">
                                            Accuracy and repeatability
                                        </td>
                                    </tr>

                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-value" data-label="Segment">
                                            Construction &amp; On-Site Operations
                                        </td>
                                        <td className="mcw-table-value" data-label="Typical Applications">
                                            Rebars, beams, structural sections
                                        </td>
                                        <td className="mcw-table-value" data-label="Common Wheel Types">
                                            Heavy-duty metal cutting wheels
                                        </td>
                                        <td className="mcw-table-value" data-label="Key Benefit">
                                            Reliable in tough site conditions
                                        </td>
                                    </tr>

                                    <tr className="mcw-table-row">
                                        <td className="mcw-table-value" data-label="Segment">
                                            DIY, Maintenance &amp; Repair
                                        </td>
                                        <td className="mcw-table-value" data-label="Typical Applications">
                                            Home repairs, plumbing, electrical work
                                        </td>
                                        <td className="mcw-table-value" data-label="Common Wheel Types">
                                            Compact / Dremel-type cutting wheels
                                        </td>
                                        <td className="mcw-table-value" data-label="Key Benefit">
                                            Clean cuts in tight spaces
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        {/* Conclusion */}
                        <div className="mcw-section mcw-conclusion">
                            <h2 className="mcw-section-title">Conclusion</h2>
                            <p className="mcw-conclusion-text">
                                The <Link href="/"> <b>Purchase Junction</b></Link> is a genuine Metal Cutting Wheel manufacturers, suppliers, dealers, distributors, stockist, exporters in India. With a comprehensive range covering modern industrial demands, our products empower users to cut smarter, faster, and more efficiently across every metalworking application. Contact us today for more information!
                            </p>
                        </div>


                        {/* FAQ Section */}
                        <div className="mcw-section">
                            <div className="mcw-faq-section">
                                <h2 className="mcw-section-title">FAQs</h2>

                                <h3 className="mcw-faq-question">
                                    1. What is the ideal Metal Cutting Wheel for angle grinders?
                                </h3>
                                <p className="mcw-faq-answer">
                                    A reinforced metal cutting wheel for angle grinder matched to the grinder’s RPM is ideal.
                                </p>

                                <h3 className="mcw-faq-question">
                                    2. Can one wheel cut both steel and aluminum?
                                </h3>
                                <p className="mcw-faq-answer">
                                    Yes, but using a dedicated metal cutting wheel for aluminum improves finish and wheel life.
                                </p>

                                <h3 className="mcw-faq-question">
                                    3. Are diamond wheels suitable for metal cutting?
                                </h3>
                                <p className="mcw-faq-answer">
                                    Diamond metal cutting wheel options are suitable for specific hard metals and composites.
                                </p>

                                <h3 className="mcw-faq-question">
                                    4. How do I choose the correct wheel size?
                                </h3>
                                <p className="mcw-faq-answer">
                                    Select based on tool compatibility, such as 4 inch, 7 inch, or 14 inch, and application depth.
                                </p>
                            </div>
                        </div>


                    </div>

                </div>
            </div >
        </>

    );
}