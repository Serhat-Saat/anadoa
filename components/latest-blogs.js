document.addEventListener('DOMContentLoaded', () => {
    const placeholder = document.getElementById('latest-blogs-placeholder');
    if (placeholder) {
        placeholder.innerHTML = `
        <div class="bg-earth-light/30 border-y border-earth-light py-16 mt-8 relative overflow-hidden">
            <div class="absolute inset-0 bg-noise opacity-20"></div>
            <div class="max-w-7xl mx-auto pl-6 md:px-6 relative z-10">
                <div class="flex flex-col md:flex-row justify-between items-end mb-10 pr-6 md:pr-0">
                    <div class="mb-4 md:mb-0">
                        <span class="text-sage font-bold tracking-widest uppercase text-sm mb-2 block">Wissen & Natur</span>
                        <h2 class="text-3xl md:text-4xl font-bold font-serif text-mocha">Entdecken Sie unser Magazin</h2>
                        <p class="text-ash-light mt-2 max-w-xl">Tauchen Sie ein in die faszinierende Welt der anatolischen Naturkunde und erfahren Sie mehr über unsere reinen Zutaten.</p>
                    </div>
                    <a href="magazin.html" class="inline-flex items-center justify-center px-6 py-3 border-2 border-mocha text-mocha hover:bg-mocha hover:text-white rounded-full font-medium transition-all duration-300 group">
                        Alle Beiträge lesen
                        <i class="ri-arrow-right-line ml-2 transform group-hover:translate-x-1 transition-transform"></i>
                    </a>
                </div>
                
                <div class="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 pr-6 md:pr-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0 custom-scrollbar">
                    <!-- Card 1: Ist Kekik Oregano oder Thymian? Türkische Kräuter erklärt -->
                    <a class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col border border-earth-light/50 flex-none w-[85vw] md:w-auto snap-center md:snap-align-none" href="ist-kekik-oregano-oder-thymian.html">
                        <div class="relative h-48 overflow-hidden bg-earth-light">
                            <div class="absolute inset-0 bg-mocha/5 opacity-10 group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                            <img loading="lazy" decoding="async" alt="Ist Kekik Oregano oder Thymian? Türkische Kräuter erklärt" class="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" src="assets/tuerkischer-oregano.webp"/>
                        </div>
                        <div class="p-5 flex flex-col flex-grow">
                            <span class="text-[10px] uppercase tracking-widest text-sage font-extrabold mb-2 block">Kräuterkunde &amp; Sprache</span>
                            <h3 class="text-lg font-bold font-serif text-mocha mb-2 group-hover:text-gold transition-colors leading-tight line-clamp-2">Ist Kekik Oregano oder Thymian? Türkische Kräuter erklärt</h3>
                            <p class="text-ash/70 text-xs mb-4 line-clamp-3 leading-relaxed">Kekik heißt Oregano und Thymian: İzmir Kekiği, Zahter &amp; Co. auf Deutsch erklärt – mit Geschmack und Verwendung.</p>
                            <div class="flex items-center justify-between text-[10px] text-ash-light font-medium mt-auto pt-4 border-t border-earth-light/60">
                                <span>31. Dezember 2026</span>
                                <span>8 Min. Lesezeit</span>
                            </div>
                        </div>
                    </a>

                    <!-- Card 2: Ätherische Öle richtig verdünnen: Tabelle &amp; Sicherheit -->
                    <a class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col border border-earth-light/50 flex-none w-[85vw] md:w-auto snap-center md:snap-align-none" href="aetherische-oele-richtig-verduennen-tabelle.html">
                        <div class="relative h-48 overflow-hidden bg-earth-light">
                            <div class="absolute inset-0 bg-mocha/5 opacity-10 group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                            <img loading="lazy" decoding="async" alt="Ätherische Öle richtig verdünnen: Tabelle &amp; Sicherheit" class="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" src="assets/lavendeloel-anadoa-naturhaus.webp"/>
                        </div>
                        <div class="p-5 flex flex-col flex-grow">
                            <span class="text-[10px] uppercase tracking-widest text-sage font-extrabold mb-2 block">Ätherische Öle &amp; Sicherheit</span>
                            <h3 class="text-lg font-bold font-serif text-mocha mb-2 group-hover:text-gold transition-colors leading-tight line-clamp-2">Ätherische Öle richtig verdünnen: Tabelle &amp; Sicherheit</h3>
                            <p class="text-ash/70 text-xs mb-4 line-clamp-3 leading-relaxed">Wie viele Tropfen auf wie viel Trägeröl? Tropfentabelle für 0,5–3 %, passende Basisöle und Hinweise für Kinder.</p>
                            <div class="flex items-center justify-between text-[10px] text-ash-light font-medium mt-auto pt-4 border-t border-earth-light/60">
                                <span>31. Dezember 2026</span>
                                <span>9 Min. Lesezeit</span>
                            </div>
                        </div>
                    </a>

                    <!-- Card 3: Türkische Kräuter auf Deutsch: Das große Lexikon -->
                    <a class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col border border-earth-light/50 flex-none w-[85vw] md:w-auto snap-center md:snap-align-none" href="tuerkische-kraeuter-auf-deutsch-lexikon.html">
                        <div class="relative h-48 overflow-hidden bg-earth-light">
                            <div class="absolute inset-0 bg-mocha/5 opacity-10 group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                            <img loading="lazy" decoding="async" alt="Türkische Kräuter auf Deutsch: Das große Lexikon" class="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" src="assets/magazin_anatolische_heilpflanzen_hero.webp"/>
                        </div>
                        <div class="p-5 flex flex-col flex-grow">
                            <span class="text-[10px] uppercase tracking-widest text-sage font-extrabold mb-2 block">Kräuterkunde &amp; Sprache</span>
                            <h3 class="text-lg font-bold font-serif text-mocha mb-2 group-hover:text-gold transition-colors leading-tight line-clamp-2">Türkische Kräuter auf Deutsch: Das große Lexikon</h3>
                            <p class="text-ash/70 text-xs mb-4 line-clamp-3 leading-relaxed">Kekik, Adaçayı, Ihlamur &amp; Co.: über 40 türkische Kräuter- und Gewürznamen mit deutscher Übersetzung und botanischem Namen.</p>
                            <div class="flex items-center justify-between text-[10px] text-ash-light font-medium mt-auto pt-4 border-t border-earth-light/60">
                                <span>14. Dezember 2026</span>
                                <span>9 Min. Lesezeit</span>
                            </div>
                        </div>
                    </a>

                    <!-- Card 4: Pekmez-Sorten im Vergleich: Traube, Dut, Johannisbrot &amp; Co. -->
                    <a class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col border border-earth-light/50 flex-none w-[85vw] md:w-auto snap-center md:snap-align-none" href="pekmez-sorten-vergleich-dut-pekmezi-auf-deutsch.html">
                        <div class="relative h-48 overflow-hidden bg-earth-light">
                            <div class="absolute inset-0 bg-mocha/5 opacity-10 group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                            <img loading="lazy" decoding="async" alt="Pekmez-Sorten im Vergleich: Traube, Dut, Johannisbrot &amp; Co." class="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" src="assets/pekmez_hero.webp"/>
                        </div>
                        <div class="p-5 flex flex-col flex-grow">
                            <span class="text-[10px] uppercase tracking-widest text-sage font-extrabold mb-2 block">Melassen &amp; Tradition</span>
                            <h3 class="text-lg font-bold font-serif text-mocha mb-2 group-hover:text-gold transition-colors leading-tight line-clamp-2">Pekmez-Sorten im Vergleich: Traube, Dut, Johannisbrot &amp; Co.</h3>
                            <p class="text-ash/70 text-xs mb-4 line-clamp-3 leading-relaxed">Was ist Pekmez und was heißt Dut Pekmezi auf Deutsch? Fünf anatolische Melassen im Vergleich: Geschmack, Herstellung, Verwendung.</p>
                            <div class="flex items-center justify-between text-[10px] text-ash-light font-medium mt-auto pt-4 border-t border-earth-light/60">
                                <span>14. Dezember 2026</span>
                                <span>8 Min. Lesezeit</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </div>
        `;
    }
});