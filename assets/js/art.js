/* MS Ventures - original vector illustrations for vehicle cards and categories.
   All artwork is generated locally; no external images are used. */
(function () {
  var COLORS = {
    White: "#eef1f5", Silver: "#c3c9d2", Grey: "#7d8694", Black: "#2b3038",
    Beige: "#d8c7a3", Sand: "#c9b38a", Green: "#4f6b4a", Red: "#c0392b", "N/A": "#9aa3b1"
  };

  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.max(0, Math.min(255, Math.round(r + amt)));
    g = Math.max(0, Math.min(255, Math.round(g + amt)));
    b = Math.max(0, Math.min(255, Math.round(b + amt)));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  var uid = 0;

  function wheel(cx, cy, r) {
    r = r || 40;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#15181d"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.58) + '" fill="#3a414c"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.5) + '" fill="none" stroke="#8b94a3" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.16) + '" fill="#c6a15b"/>' +
      '<g stroke="#9aa3b1" stroke-width="3" stroke-linecap="round">' +
      '<line x1="' + cx + '" y1="' + (cy - r * 0.45) + '" x2="' + cx + '" y2="' + (cy + r * 0.45) + '"/>' +
      '<line x1="' + (cx - r * 0.45) + '" y1="' + cy + '" x2="' + (cx + r * 0.45) + '" y2="' + cy + '"/>' +
      '</g>';
  }

  var GLASS = "#1f3147";
  var GLASS_HI = "#3d5a7a";

  function body(type, paint, dark) {
    var s = ' stroke="' + dark + '" stroke-width="3" stroke-linejoin="round"';
    switch (type) {
      case "sedan":
      case "taxi":
        return {
          shape: '<path d="M70 300 L70 262 Q72 236 104 228 L214 212 L286 158 Q300 148 324 148 L452 150 Q474 152 490 170 L540 214 L676 230 Q710 236 712 262 L712 300 Q712 314 696 314 L86 314 Q70 314 70 300 Z" fill="' + paint + '"' + s + '/>',
          glass: '<path d="M240 208 L296 166 Q306 158 322 158 L376 159 L376 208 Z" fill="' + GLASS + '"/><path d="M390 159 L448 160 Q466 162 478 176 L510 208 L390 208 Z" fill="' + GLASS + '"/><path d="M250 204 L300 168" stroke="' + GLASS_HI + '" stroke-width="4" stroke-linecap="round"/>',
          details: '<line x1="382" y1="214" x2="382" y2="306" stroke="' + dark + '" stroke-width="2"/><rect x="330" y="226" width="34" height="6" rx="3" fill="' + dark + '"/><rect x="404" y="226" width="34" height="6" rx="3" fill="' + dark + '"/><path d="M684 240 L708 244 L708 262 L684 258 Z" fill="#f4e3b2"/><path d="M72 242 L92 240 L92 258 L72 260 Z" fill="#b8322a"/>' +
            (type === "taxi" ? '<rect x="352" y="118" width="66" height="28" rx="6" fill="#f2c230" stroke="#1b1b1b" stroke-width="3"/><text x="385" y="138" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="15" fill="#1b1b1b">TAXI</text>' : ''),
          wheels: [[200, 312], [590, 312]], wr: 42
        };
      case "suv":
      case "armoured":
        return {
          shape: '<path d="M66 296 L66 214 Q66 196 86 194 L214 188 L262 124 Q270 114 288 114 L600 114 Q622 114 634 130 L690 190 L716 198 Q730 202 730 220 L730 296 Q730 310 714 310 L82 310 Q66 310 66 296 Z" fill="' + paint + '"' + s + '/>',
          glass: '<path d="M232 186 L272 128 Q278 122 290 122 L372 122 L372 186 Z" fill="' + GLASS + '"/><rect x="386" y="122" width="104" height="64" rx="4" fill="' + GLASS + '"/><path d="M504 122 L596 122 Q612 122 622 134 L660 186 L504 186 Z" fill="' + GLASS + '"/><path d="M244 182 L280 130" stroke="' + GLASS_HI + '" stroke-width="4" stroke-linecap="round"/>',
          details: '<line x1="379" y1="192" x2="379" y2="302" stroke="' + dark + '" stroke-width="2"/><line x1="497" y1="192" x2="497" y2="302" stroke="' + dark + '" stroke-width="2"/><rect x="330" y="204" width="34" height="6" rx="3" fill="' + dark + '"/><rect x="446" y="204" width="34" height="6" rx="3" fill="' + dark + '"/><path d="M700 206 L726 210 L726 228 L700 224 Z" fill="#f4e3b2"/><path d="M68 206 L86 204 L86 224 L68 226 Z" fill="#b8322a"/><rect x="284" y="104" width="320" height="8" rx="4" fill="' + dark + '"/>' +
            (type === "armoured" ? '<path d="M66 250 L730 250" stroke="' + dark + '" stroke-width="2" opacity="0.6"/><rect x="386" y="122" width="104" height="64" rx="4" fill="#0f141b"/><rect x="504" y="122" width="150" height="64" rx="4" fill="#0f141b" opacity="0.85"/>' : ''),
          wheels: [[196, 308], [604, 308]], wr: 46
        };
      case "offroad":
        return {
          shape: '<path d="M60 290 L60 206 Q60 190 82 188 L210 182 L258 118 Q266 108 284 108 L600 108 Q622 108 634 124 L690 184 L716 192 Q732 196 732 214 L732 290 Q732 304 716 304 L76 304 Q60 304 60 290 Z" fill="' + paint + '"' + s + '/>',
          glass: '<path d="M228 180 L268 122 Q274 116 286 116 L372 116 L372 180 Z" fill="' + GLASS + '"/><rect x="386" y="116" width="104" height="64" rx="4" fill="' + GLASS + '"/><path d="M504 116 L596 116 Q612 116 622 128 L660 180 L504 180 Z" fill="' + GLASS + '"/><path d="M240 176 L276 124" stroke="' + GLASS_HI + '" stroke-width="4" stroke-linecap="round"/>',
          details: '<line x1="379" y1="186" x2="379" y2="296" stroke="' + dark + '" stroke-width="2"/><line x1="497" y1="186" x2="497" y2="296" stroke="' + dark + '" stroke-width="2"/><rect x="250" y="84" width="380" height="10" rx="3" fill="#1b1f26"/><g fill="#1b1f26"><rect x="268" y="94" width="8" height="16"/><rect x="604" y="94" width="8" height="16"/></g><g fill="#f4e3b2" stroke="#1b1f26" stroke-width="2"><circle cx="300" cy="78" r="8"/><circle cx="330" cy="78" r="8"/><circle cx="360" cy="78" r="8"/></g><path d="M690 196 L690 120 Q690 112 700 112 L706 112" fill="none" stroke="#1b1f26" stroke-width="7" stroke-linecap="round"/><circle cx="712" cy="318" r="34" fill="#15181d"/><circle cx="712" cy="318" r="18" fill="#3a414c"/><path d="M700 206 L728 210 L728 228 L700 224 Z" fill="#f4e3b2"/>',
          wheels: [[196, 306], [596, 306]], wr: 52
        };
      case "pickup":
        return {
          shape: '<path d="M64 296 L64 226 Q64 210 84 208 L150 204 L214 198 L262 130 Q270 120 288 120 L404 120 Q422 120 430 136 L462 198 L716 198 Q730 198 730 214 L730 296 Q730 310 714 310 L80 310 Q64 310 64 296 Z" fill="' + paint + '"' + s + '/>',
          glass: '<path d="M232 196 L272 134 Q278 128 290 128 L340 128 L340 196 Z" fill="' + GLASS + '"/><rect x="352" y="128" width="70" height="68" rx="4" fill="' + GLASS + '"/><path d="M244 192 L280 136" stroke="' + GLASS_HI + '" stroke-width="4" stroke-linecap="round"/>',
          details: '<line x1="346" y1="202" x2="346" y2="302" stroke="' + dark + '" stroke-width="2"/><line x1="438" y1="204" x2="438" y2="304" stroke="' + dark + '" stroke-width="2"/><line x1="470" y1="222" x2="710" y2="222" stroke="' + dark + '" stroke-width="2" opacity="0.6"/><rect x="300" y="212" width="34" height="6" rx="3" fill="' + dark + '"/><path d="M702 208 L726 208 L726 226 L702 226 Z" fill="#f4e3b2" opacity="0"/><path d="M66 214 L86 212 L86 232 L66 234 Z" fill="#f4e3b2"/><path d="M714 214 L728 214 L728 236 L714 236 Z" fill="#b8322a"/>',
          wheels: [[176, 308], [612, 308]], wr: 46
        };
      case "van":
      case "ambulance":
        return {
          shape: '<path d="M72 300 L72 150 Q72 118 106 116 L636 116 Q676 116 694 150 L724 214 Q732 230 732 250 L732 300 Q732 312 718 312 L86 312 Q72 312 72 300 Z" fill="' + paint + '"' + s + '/>',
          glass: '<path d="M646 128 Q670 130 682 152 L710 208 L640 208 L640 128 Z" fill="' + GLASS + '"/><rect x="470" y="132" width="156" height="76" rx="5" fill="' + GLASS + '"/><rect x="300" y="132" width="156" height="76" rx="5" fill="' + GLASS + '"/><rect x="130" y="132" width="156" height="76" rx="5" fill="' + GLASS + '"/><path d="M652 140 L676 190" stroke="' + GLASS_HI + '" stroke-width="4" stroke-linecap="round"/>',
          details: '<line x1="300" y1="214" x2="300" y2="306" stroke="' + dark + '" stroke-width="2"/><line x1="470" y1="214" x2="470" y2="306" stroke="' + dark + '" stroke-width="2"/><rect x="420" y="226" width="34" height="6" rx="3" fill="' + dark + '"/><path d="M706 222 L728 226 L728 246 L706 242 Z" fill="#f4e3b2"/>' +
            (type === "ambulance" ? '<rect x="72" y="232" width="660" height="18" fill="#d23b30"/><g fill="#d23b30"><rect x="356" y="240" width="44" height="12" transform="translate(0 -6)"/><rect x="372" y="222" width="12" height="44"/></g><rect x="330" y="100" width="80" height="16" rx="5" fill="#2f6fd6" stroke="#1b1f26" stroke-width="2"/>' : ''),
          wheels: [[190, 310], [610, 310]], wr: 44
        };
      case "bus":
        return {
          shape: '<path d="M60 300 L60 130 Q60 104 90 104 L700 104 Q730 104 730 134 L730 300 Q730 312 716 312 L74 312 Q60 312 60 300 Z" fill="' + paint + '"' + s + '/>',
          glass: '<rect x="84" y="122" width="110" height="80" rx="5" fill="' + GLASS + '"/><rect x="206" y="122" width="110" height="80" rx="5" fill="' + GLASS + '"/><rect x="328" y="122" width="110" height="80" rx="5" fill="' + GLASS + '"/><rect x="450" y="122" width="110" height="80" rx="5" fill="' + GLASS + '"/><path d="M572 122 L706 122 Q718 122 718 136 L718 202 L572 202 Z" fill="' + GLASS + '"/>',
          details: '<line x1="572" y1="206" x2="572" y2="306" stroke="' + dark + '" stroke-width="2"/><line x1="60" y1="236" x2="730" y2="236" stroke="#c6a15b" stroke-width="6"/><path d="M706 214 L726 214 L726 232 L706 232 Z" fill="#f4e3b2"/>',
          wheels: [[176, 310], [620, 310]], wr: 44
        };
      case "fire":
        return {
          shape: '<path d="M56 296 L56 150 Q56 130 76 130 L470 130 L470 110 L520 110 L520 196 L540 196 L560 140 Q566 128 580 128 L690 128 Q712 128 720 150 L734 200 L734 296 Q734 310 720 310 L70 310 Q56 310 56 296 Z" fill="#c0392b" stroke="#7d1f17" stroke-width="3" stroke-linejoin="round"/>',
          glass: '<path d="M572 142 L684 142 Q700 142 706 158 L718 196 L562 196 Z" fill="' + GLASS + '"/>',
          details: '<g fill="#a9b1bd" stroke="#6d7684" stroke-width="2"><rect x="80" y="196" width="110" height="80" rx="4"/><rect x="204" y="196" width="110" height="80" rx="4"/><rect x="328" y="196" width="110" height="80" rx="4"/></g><g stroke="#6d7684" stroke-width="2"><line x1="80" y1="216" x2="190" y2="216"/><line x1="80" y1="236" x2="190" y2="236"/><line x1="80" y1="256" x2="190" y2="256"/><line x1="204" y1="216" x2="314" y2="216"/><line x1="204" y1="236" x2="314" y2="236"/><line x1="204" y1="256" x2="314" y2="256"/><line x1="328" y1="216" x2="438" y2="216"/><line x1="328" y1="236" x2="438" y2="236"/><line x1="328" y1="256" x2="438" y2="256"/></g><rect x="56" y="168" width="464" height="12" fill="#eef1f5"/><rect x="540" y="230" width="194" height="12" fill="#eef1f5"/><rect x="300" y="92" width="70" height="16" rx="5" fill="#2f6fd6"/><rect x="120" y="118" width="300" height="10" rx="4" fill="#9aa3b1"/>',
          wheels: [[180, 308], [610, 308]], wr: 46
        };
      case "parts":
      default:
        return { parts: true };
    }
  }

  function partsArt(id) {
    return '<g>' +
      // tyre
      '<circle cx="250" cy="240" r="112" fill="#1a1d22"/><circle cx="250" cy="240" r="96" fill="none" stroke="#2c313a" stroke-width="10" stroke-dasharray="10 8"/>' +
      '<circle cx="250" cy="240" r="62" fill="#8d96a4"/><circle cx="250" cy="240" r="50" fill="#5d6674"/><circle cx="250" cy="240" r="14" fill="#c6a15b"/>' +
      '<g fill="#aeb6c2"><circle cx="250" cy="205" r="7"/><circle cx="283" cy="229" r="7"/><circle cx="270" cy="268" r="7"/><circle cx="230" cy="268" r="7"/><circle cx="217" cy="229" r="7"/></g>' +
      // oil filter
      '<rect x="440" y="170" width="120" height="170" rx="18" fill="#c6a15b"/><rect x="440" y="170" width="120" height="26" rx="10" fill="#9c7c3f"/><g stroke="#9c7c3f" stroke-width="4"><line x1="462" y1="214" x2="462" y2="322"/><line x1="486" y1="214" x2="486" y2="322"/><line x1="510" y1="214" x2="510" y2="322"/><line x1="534" y1="214" x2="534" y2="322"/></g>' +
      // brake disc
      '<circle cx="640" cy="290" r="70" fill="#9aa3b1"/><circle cx="640" cy="290" r="56" fill="none" stroke="#7b8492" stroke-width="3"/><circle cx="640" cy="290" r="28" fill="#4d5562"/><circle cx="640" cy="290" r="9" fill="#c6a15b"/><g fill="#6d7684"><circle cx="640" cy="272" r="4"/><circle cx="657" cy="284" r="4"/><circle cx="650" cy="304" r="4"/><circle cx="630" cy="304" r="4"/><circle cx="623" cy="284" r="4"/></g>' +
      '</g>';
  }

  /* Returns an SVG string. opts: { color, label, hero } */
  window.MSV_ART = function (type, opts) {
    opts = opts || {};
    var id = "a" + (++uid);
    var paint = COLORS[opts.color] || COLORS.Silver;
    var dark = shade(paint, -60);
    var b = body(type, paint, dark);
    var content;
    if (b.parts) {
      content = partsArt(id);
    } else {
      var wheels = b.wheels.map(function (w) { return wheel(w[0], w[1], b.wr); }).join("");
      content = '<ellipse cx="400" cy="' + (b.wheels[0][1] + b.wr - 2) + '" rx="350" ry="14" fill="#000" opacity="0.35"/>' + b.shape + b.glass + b.details + wheels;
    }
    var label = opts.label ? '<text x="40" y="56" font-family="Inter,Arial,sans-serif" font-size="20" font-weight="600" letter-spacing="3" fill="#c6a15b" opacity="0.9">' + String(opts.label).toUpperCase().replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</text>' : "";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-label="' + (opts.alt || "Vehicle illustration").replace(/"/g, "&quot;") + '" preserveAspectRatio="xMidYMid meet">' +
      '<defs>' +
      '<linearGradient id="bg' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2b45"/><stop offset="1" stop-color="#0c1322"/></linearGradient>' +
      '<radialGradient id="glow' + id + '" cx="0.5" cy="0.45" r="0.55"><stop offset="0" stop-color="#c6a15b" stop-opacity="0.22"/><stop offset="1" stop-color="#c6a15b" stop-opacity="0"/></radialGradient>' +
      '<pattern id="grid' + id + '" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1"/></pattern>' +
      '</defs>' +
      '<rect width="800" height="450" fill="url(#bg' + id + ')"/>' +
      '<rect width="800" height="450" fill="url(#grid' + id + ')"/>' +
      '<rect width="800" height="450" fill="url(#glow' + id + ')"/>' +
      '<line x1="0" y1="372" x2="800" y2="372" stroke="#c6a15b" stroke-opacity="0.25"/>' +
      content + label +
      '<text x="760" y="424" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="16" font-weight="600" letter-spacing="2" fill="#ffffff" opacity="0.35">MS VENTURES</text>' +
      '</svg>';
  };
})();
