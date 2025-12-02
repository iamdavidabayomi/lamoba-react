

export const PromoBanner = () => {
    return (
        <section className="bg-[#64963C] text-white py-3">
            <div className="container mx-auto px-4 text-center">
                <p className="font-bold text-base md:text-lg">
                    ❄️ Winter Special: <span className="text-[#F5F9F2] underline">15% KORTING</span> op alle verhuizingen!
                    Gebruik code <span className="bg-white text-[#64963C] px-2 py-0.5 rounded font-mono mx-2 border border-[#64963C]">WINTER15</span>
                    <span className="text-sm font-normal opacity-90">(Geldig t/m 31 jan 2026)</span>
                </p>
            </div>
        </section>
    );
};
