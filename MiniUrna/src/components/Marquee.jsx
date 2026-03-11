export default function Marquee() {
    const items = [
        '✦ Handmade with Love',
        '✦ Minimal Design',
        '✦ Perfect for Gifting',
        '✦ Crocheted by Hand',
        '✦ Aesthetic & Cozy',
        '✦ One-of-a-Kind',
        '✦ Handmade with Love',
        '✦ Minimal Design',
        '✦ Perfect for Gifting',
        '✦ Crocheted by Hand',
        '✦ Aesthetic & Cozy',
        '✦ One-of-a-Kind',
    ];

    return (
        <div className="bg-primary overflow-hidden py-4">
            <div className="animate-marquee flex whitespace-nowrap">
                {items.map((item, index) => (
                    <span
                        key={index}
                        className="text-white text-sm md:text-base font-medium mx-8 tracking-wide"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}
