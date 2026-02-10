import React from 'react';

const MENU_DATA = [
  {
    category: "Seafood & Pasta",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=2670&auto=format&fit=crop",
    items: [
      { name: "Chioppino", price: "30", desc: "Alaskan shellfish stew. Saffron broth." },
      { name: "Clams Vongolé", price: "27", desc: "White wine. Garlic. Herbs." },
      { name: "Scallops Florentine", price: "26", desc: "Cream reduction. Spinach. Artisan pasta." }
    ]
  },
  {
    category: "Signature Appetizers",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2670&auto=format&fit=crop",
    items: [
      { name: "Lemon Herb Clams", price: "14", desc: "Citrus steam. Garden aromatics." },
      { name: "Calamari Fritti", price: "13", desc: "Golden rings. House aioli." },
      { name: "Ring of Fire", price: "13", desc: "Spiced calamari. Mediterranean heat." }
    ]
  },
  {
    category: "Salads & Light Fare",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2670&auto=format&fit=crop",
    items: [
      { name: "Spinach Salad", price: "14", desc: "Baby spinach. Toasted walnuts. Feta." },
      { name: "Classic Caesar", price: "12", desc: "Aged parmesan. Herb brioche croutons." }
    ]
  }
];

const MenuSection: React.FC = () => {
  return (
    <section className="py-40 px-6 bg-[#1a1a1a] relative" id="menu">
      <div className="max-w-7xl mx-auto space-y-40">

        {/* Header */}
        <div className="text-center">
          <h2 className="text-6xl md:text-8xl font-serif italic text-[#f2f0e9]/90 mb-6">Culinary Arts</h2>
          <div className="w-16 h-[1px] bg-[#c5a059] mx-auto mb-6"></div>
          <p className="text-[#f2f0e9]/50 text-sm uppercase tracking-[0.3em]">Tradition • Innovation • Alaska</p>
        </div>

        {MENU_DATA.map((group, idx) => (
          <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 shadow-2xl group`}>

            {/* Image */}
            <div className="w-full lg:w-1/2 h-[500px] lg:h-[600px] overflow-hidden relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
              <img
                src={group.image}
                alt={group.category}
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
              />
            </div>

            {/* Content Card */}
            <div className="w-full lg:w-1/2 bg-[#222] p-12 lg:p-20 flex flex-col justify-center relative">
              <div className="absolute top-8 left-8 text-[#f2f0e9]/10 text-9xl font-serif italic pointer-events-none -z-10 translate-y-[-20px]">
                {idx + 1}
              </div>

              <h3 className="text-4xl font-serif text-[#c5a059] italic mb-12">{group.category}</h3>

              <div className="space-y-10">
                {group.items.map((item, j) => (
                  <div key={j} className="border-b border-white/5 pb-4 hover:border-[#c5a059]/30 transition-colors">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-medium text-[#f2f0e9]">{item.name}</h4>
                      <span className="text-[#c5a059] font-serif italic text-lg">{item.price}</span>
                    </div>
                    <p className="text-sm text-[#f2f0e9]/40 font-light italic">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}

        <div className="text-center pt-20">
          <a href="#location" className="text-[#f2f0e9] text-xs uppercase tracking-[0.4em] border-b border-[#c5a059] pb-2 hover:text-[#c5a059] transition-colors">
            View Full Wine List
          </a>
        </div>

      </div>
    </section>
  );
};

export default MenuSection;
