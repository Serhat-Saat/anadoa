const footerHTML = `
<footer class="bg-mocha text-white pt-24 pb-12 relative z-20" id="mega-footer">
<!-- Top SVG Wave (Bubbling up from bg-mocha to overlap any background) -->
<div class="absolute bottom-full left-0 w-full overflow-hidden leading-none z-0 translate-y-[1px]">
    <svg class="relative block w-full h-[30px] md:h-[60px] -scale-y-100 text-mocha" preserveaspectratio="none" viewbox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,80 C400,0 800,120 1200,40 V0 H0 Z" fill="currentColor"></path>
    </svg>
</div>
<div class="max-w-7xl mx-auto px-6 relative z-10">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
<!-- Col 1: Brand & About -->
<div class="space-y-6 transform">
<img loading="lazy" decoding="async" alt="Anadoa Logo" class="h-20 w-auto brightness-0 invert opacity-90 -ml-2" src="assets/anadoa-logo-1000-500.webp"/>
<p class="text-white/70 font-light text-sm leading-relaxed pr-4">
                    Anadoa Naturhaus bringt die unberührte Kraft der anatolischen Hochebenen direkt zu Ihnen nach Deutschland. Entdecken Sie unsere erlesene Kollektion aus schonend kaltgepressten Premium-Ölen, traditionellen Kräuterpasten (Macun), naturtrüben Bio-Fruchtmelassen (Pekmez) und handverlesenen anatolischen Kräutertees – naturrein, laborgeprüft und mit Liebe für Ihr ganzheitliches Wohlbefinden abgefüllt.
                </p>
<div class="flex flex-wrap gap-2 pt-2">
<a class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors shadow-lg" href="https://www.instagram.com/anadoa_naturhaus" target="_blank" rel="noopener" aria-label="Instagram">
<i class="ri-instagram-line text-lg"></i>
</a>
<a class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors shadow-lg" href="https://www.facebook.com/people/Anadoa-Naturhaus/100064635922301/" target="_blank" rel="noopener" aria-label="Facebook">
<i class="ri-facebook-fill text-lg"></i>
</a>
<a class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors shadow-lg" href="https://de.pinterest.com/anadoa_naturhaus/" target="_blank" rel="noopener" aria-label="Pinterest">
<i class="ri-pinterest-line text-lg"></i>
</a>
<a class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors shadow-lg" href="https://www.tiktok.com/@anadoa.de" target="_blank" rel="noopener" aria-label="TikTok">
<i class="ri-tiktok-line text-lg"></i>
</a>
<a class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors shadow-lg" href="https://www.youtube.com/@AnadoaNaturhaus" target="_blank" rel="noopener" aria-label="YouTube">
<i class="ri-youtube-line text-lg"></i>
</a>
<a class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors shadow-lg" href="https://www.linkedin.com/company/anadoa-naturhaus" target="_blank" rel="noopener" aria-label="LinkedIn">
<i class="ri-linkedin-line text-lg"></i>
</a>
</div>
</div>
<!-- Col 2: Shop -->
<div class="transform">
<h4 class="font-serif font-bold text-lg mb-6 text-gold border-b border-white/10 pb-2 inline-block">Online Shop</h4>
<ul class="space-y-3 text-white/70 text-sm font-medium">
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="kaltgepresste-oele.html">Kaltgepresste Öle</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="aetherische-oele.html">Ätherische Öle</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="pasten.html">Traditionelle Pasten</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="tee.html">Naturtee &amp; Kuren</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="sirupe.html">Natürliche Sirupe</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="essig.html">Lebendige Essige</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="gewuerze.html">Natürliche Gewürze</a></li>
</ul>
</div>
<!-- Col 3: Unternehmen -->
<div class="transform">
<h4 class="font-serif font-bold text-lg mb-6 text-gold border-b border-white/10 pb-2 inline-block">Unternehmen</h4>
<ul class="space-y-3 text-white/70 text-sm font-medium">
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="philosophie.html">Unsere Philosophie</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="team.html">Anadoa Team</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="/#qualitaet">Qualitätsversprechen</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="magazin.html">Magazin (Wissen)</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="rezepte.html">Rezepte &amp; Kochen</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="/#faq">Häufige Fragen (FAQ)</a></li>
</ul>
</div>
<!-- Col 4: Rechtliches & Kontakt -->
<div class="transform">
<h4 class="font-serif font-bold text-lg mb-6 text-gold border-b border-white/10 pb-2 inline-block">Rechtliches &amp; Service</h4>
<ul class="space-y-3 text-white/70 text-sm font-medium">
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="impressum.html">Impressum</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="agb.html">AGB</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="datenschutz.html">Datenschutz</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="#" data-cookie-settings>Cookie-Einstellungen</a></li>
<li><a class="hover:text-gold hover:translate-x-1 transform transition-all block" href="barrierefreiheit.html">Barrierefreiheit</a></li>
</ul>
</div>
</div>
<!-- Bottom Bar -->
<div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
<p class="text-white/50 text-xs text-center md:text-left">
                © 2026 Anadoa Naturhaus. Alle Rechte vorbehalten.
            </p>
<div class="flex items-center gap-6 text-white/50 text-xs font-medium">
<span class="flex items-center gap-2"><i class="ri-shield-check-line text-gold text-lg"></i> Sichere Zahlung</span>
<span class="flex items-center gap-2"><i class="ri-truck-line text-gold text-lg"></i> Schneller Versand (DHL)</span>
</div>
</div>
</div>
</footer>
`;
(function () {
  var ph = document.getElementById('footer-placeholder');
  if (ph) ph.outerHTML = footerHTML; // bereits statisch eingebettet (tools/prerender.py) -> nichts tun
})();
