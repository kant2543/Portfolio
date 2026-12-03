/* Portfolio page logic.
   - Component (below) holds the career chapters, map geometry and label layout.
   - render() writes its output into the page. */
(function () {
  'use strict';
  var T = {"stops": "\n<li>\n<button type=\"button\" class=\"chap\" data-pick=\"{{s.i}}\" aria-pressed=\"{{s.pressed}}\" style=\"width: 100%; display: flex; align-items: center; gap: 12px; padding: 10px 12px; min-height: 56px; background: {{s.bg}}; border: 1px solid {{s.border}}; border-radius: 10px; cursor: pointer; text-align: left; font: inherit; color: #121614; box-shadow: {{s.shadow}}; transition: background .2s ease, border-color .2s ease, box-shadow .2s ease, transform .2s ease\">\n<span style=\"flex: 0 0 28px; width: 28px; height: 28px; border-radius: 50%; background: {{s.numBg}}; color: {{s.numFg}}; font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{s.n}}</span>\n<span style=\"flex: 1 1 0; min-width: 0\">\n<span style=\"display: block; font-size: 12px; font-weight: 600; color: {{s.yearColor}}\">{{s.period}}</span>\n<span style=\"display: block; font-weight: 600; font-size: 15px; line-height: 1.3\">{{s.role}}</span>\n<span style=\"display: block; font-size: 13px; color: #5C645F\">{{s.org}} · {{s.areaShort}}</span>\n</span>\n<span class=\"chap-go\" style=\"flex: 0 0 auto; display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 600; color: {{s.goColor}}\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 3l5 5-5 5\"></path></svg></span>\n</button>\n</li>\n", "labels": "\n<span style=\"position: absolute; left: {{l.x}}%; top: {{l.y}}%; transform: translate({{l.tx}}, -50%); background: {{l.bg}}; color: #FFFFFF; font-size: 11px; font-weight: 600; line-height: 1.2; padding: 4px 7px; border-radius: 6px; white-space: nowrap; pointer-events: none; animation: {{l.anim}}\">{{l.text}}</span>\n", "base": "\n<span aria-hidden=\"true\" style=\"position: absolute; left: {{base.x}}%; top: {{base.y}}%; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; background: #0B6B43; border: 3px solid #FFFFFF; box-sizing: border-box; box-shadow: 0 2px 8px rgba(18,22,20,0.35)\"></span>\n<span aria-hidden=\"true\" style=\"position: absolute; left: {{base.x}}%; top: {{base.y}}%; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; border: 2px solid #0B6B43; box-sizing: border-box; animation: pulse 1.8s ease-out infinite\"></span>\n<span style=\"position: absolute; left: 12px; bottom: 12px; display: inline-flex; align-items: center; gap: 6px; background: #FFFFFF; color: #0B6B43; border: 1px solid #0B6B43; font-size: 12px; font-weight: 700; padding: 5px 9px; border-radius: 8px; white-space: nowrap\"><span style=\"width: 8px; height: 8px; border-radius: 50%; background: #0B6B43\"></span>Base · {{base.name}}</span>\n", "card": "\n<div role=\"region\" aria-live=\"polite\" aria-label=\"Chapter details\" style=\"background: #FFFFFF; border: 1px solid #DDE1DD; border-radius: 12px; padding: 16px 18px 14px; box-sizing: border-box; animation: {{popAnim}}\">\n<div style=\"display: flex; justify-content: space-between; align-items: flex-start; gap: 8px\">\n<span style=\"font-size: 12px; color: #5C645F\">{{pop.period}} · {{pop.org}}</span>\n<button type=\"button\" data-action=\"close\" aria-label=\"Close\" style=\"width: 32px; height: 32px; margin: -8px -8px 0 0; border: 0; background: transparent; cursor: pointer; color: #5C645F; display: flex; align-items: center; justify-content: center\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 14 14\" aria-hidden=\"true\"><path d=\"M2 2l10 10M12 2L2 12\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"></path></svg></button>\n</div>\n<h3 style=\"font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 17px; line-height: 1.25; margin: 2px 0 4px\">{{pop.role}}</h3>\n<p style=\"font-size: 12px; color: #0B6B43; font-weight: 600; margin: 0 0 8px\">{{pop.area}}</p>{{{photosHtml}}}\n<ul style=\"margin: 0 0 10px; padding-left: 16px; font-size: 14px; line-height: 1.55; color: #3B423E\">\n{{{bulletsHtml}}}\n</ul>\n<div style=\"border-top: 1px solid #DDE1DD; padding-top: 10px; display: flex; justify-content: space-between; align-items: center; gap: 8px\">\n<span style=\"font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 15px; color: #0B6B43\">{{pop.proof}}</span><a href=\"#work\" style=\"display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border: 1px solid #C9CEC9; border-radius: 8px; color: #121614; text-decoration: none; font-size: 13px; font-weight: 600; white-space: nowrap\">See my work<svg width=\"14\" height=\"14\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 3v10M3.5 8.5L8 13l4.5-4.5\"></path></svg></a>\n\n</div>\n</div>\n", "others": "\n<div style=\"display: flex; flex-wrap: wrap; gap: 8px 32px; padding: 18px 0; border-bottom: 1px solid #DDE1DD; font-size: 16px\">\n<span style=\"flex: 0 0 280px; font-weight: 600\">{{o.name}}</span>\n<span style=\"flex: 1 1 360px; color: #3B423E\">{{o.desc}}</span>\n<span style=\"flex: 0 0 220px; color: #5C645F; font-size: 14px\">{{o.stack}}</span>\n</div>\n", "arcs": "<path d=\"{{a0.d}}\" pathLength=\"1\" fill=\"none\" stroke=\"{{a0.stroke}}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"1 1\" style=\"display: {{a0.disp}}; animation: {{a0.draw}}\"></path>\n<circle r=\"7\" fill=\"#D9822B\" stroke=\"#FFFFFF\" stroke-width=\"2\" style=\"display: {{a0.disp}}; offset-path: path('{{a0.d}}'); offset-rotate: 0deg; animation: {{a0.fly}}\"></circle>\n<path d=\"{{a1.d}}\" pathLength=\"1\" fill=\"none\" stroke=\"{{a1.stroke}}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"1 1\" style=\"display: {{a1.disp}}; animation: {{a1.draw}}\"></path>\n<circle r=\"7\" fill=\"#D9822B\" stroke=\"#FFFFFF\" stroke-width=\"2\" style=\"display: {{a1.disp}}; offset-path: path('{{a1.d}}'); offset-rotate: 0deg; animation: {{a1.fly}}\"></circle>\n<path d=\"{{a2.d}}\" pathLength=\"1\" fill=\"none\" stroke=\"{{a2.stroke}}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"1 1\" style=\"display: {{a2.disp}}; animation: {{a2.draw}}\"></path>\n<circle r=\"7\" fill=\"#D9822B\" stroke=\"#FFFFFF\" stroke-width=\"2\" style=\"display: {{a2.disp}}; offset-path: path('{{a2.d}}'); offset-rotate: 0deg; animation: {{a2.fly}}\"></circle>\n<path d=\"{{a3.d}}\" pathLength=\"1\" fill=\"none\" stroke=\"{{a3.stroke}}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"1 1\" style=\"display: {{a3.disp}}; animation: {{a3.draw}}\"></path>\n<circle r=\"7\" fill=\"#D9822B\" stroke=\"#FFFFFF\" stroke-width=\"2\" style=\"display: {{a3.disp}}; offset-path: path('{{a3.d}}'); offset-rotate: 0deg; animation: {{a3.fly}}\"></circle>\n<path d=\"{{a4.d}}\" pathLength=\"1\" fill=\"none\" stroke=\"{{a4.stroke}}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"1 1\" style=\"display: {{a4.disp}}; animation: {{a4.draw}}\"></path>\n<circle r=\"7\" fill=\"#D9822B\" stroke=\"#FFFFFF\" stroke-width=\"2\" style=\"display: {{a4.disp}}; offset-path: path('{{a4.d}}'); offset-rotate: 0deg; animation: {{a4.fly}}\"></circle>\n<path d=\"{{a5.d}}\" pathLength=\"1\" fill=\"none\" stroke=\"{{a5.stroke}}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"1 1\" style=\"display: {{a5.disp}}; animation: {{a5.draw}}\"></path>\n<circle r=\"7\" fill=\"#D9822B\" stroke=\"#FFFFFF\" stroke-width=\"2\" style=\"display: {{a5.disp}}; offset-path: path('{{a5.d}}'); offset-rotate: 0deg; animation: {{a5.fly}}\"></circle>\n<path d=\"{{a6.d}}\" pathLength=\"1\" fill=\"none\" stroke=\"{{a6.stroke}}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"1 1\" style=\"display: {{a6.disp}}; animation: {{a6.draw}}\"></path>\n<circle r=\"7\" fill=\"#D9822B\" stroke=\"#FFFFFF\" stroke-width=\"2\" style=\"display: {{a6.disp}}; offset-path: path('{{a6.d}}'); offset-rotate: 0deg; animation: {{a6.fly}}\"></circle>\n<line x1=\"{{ln0.x1}}\" y1=\"{{ln0.y1}}\" x2=\"{{ln0.x2}}\" y2=\"{{ln0.y2}}\" stroke=\"#121614\" stroke-width=\"1.5\" style=\"display: {{ln0.disp}}; animation: {{ln0.anim}}\"></line>\n<line x1=\"{{ln1.x1}}\" y1=\"{{ln1.y1}}\" x2=\"{{ln1.x2}}\" y2=\"{{ln1.y2}}\" stroke=\"#121614\" stroke-width=\"1.5\" style=\"display: {{ln1.disp}}; animation: {{ln1.anim}}\"></line>\n<line x1=\"{{ln2.x1}}\" y1=\"{{ln2.y1}}\" x2=\"{{ln2.x2}}\" y2=\"{{ln2.y2}}\" stroke=\"#121614\" stroke-width=\"1.5\" style=\"display: {{ln2.disp}}; animation: {{ln2.anim}}\"></line>\n<line x1=\"{{ln3.x1}}\" y1=\"{{ln3.y1}}\" x2=\"{{ln3.x2}}\" y2=\"{{ln3.y2}}\" stroke=\"#121614\" stroke-width=\"1.5\" style=\"display: {{ln3.disp}}; animation: {{ln3.anim}}\"></line>\n<line x1=\"{{ln4.x1}}\" y1=\"{{ln4.y1}}\" x2=\"{{ln4.x2}}\" y2=\"{{ln4.y2}}\" stroke=\"#121614\" stroke-width=\"1.5\" style=\"display: {{ln4.disp}}; animation: {{ln4.anim}}\"></line>\n<line x1=\"{{ln5.x1}}\" y1=\"{{ln5.y1}}\" x2=\"{{ln5.x2}}\" y2=\"{{ln5.y2}}\" stroke=\"#121614\" stroke-width=\"1.5\" style=\"display: {{ln5.disp}}; animation: {{ln5.anim}}\"></line>\n<line x1=\"{{ln6.x1}}\" y1=\"{{ln6.y1}}\" x2=\"{{ln6.x2}}\" y2=\"{{ln6.y2}}\" stroke=\"#121614\" stroke-width=\"1.5\" style=\"display: {{ln6.disp}}; animation: {{ln6.anim}}\"></line>"};
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function get(scope, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, scope);
  }
  function fill(tpl, scope) {
    return tpl
      .replace(/\{\{\{\s*([\w.$]+)\s*\}\}\}/g, function (_, p) { var v = get(scope, p); return v == null ? '' : String(v); })
      .replace(/\{\{\s*([\w.$]+)\s*\}\}/g, function (_, p) { return esc(get(scope, p)); });
  }
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) { for (var k in patch) this.state[k] = patch[k]; render(); }
  }

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { active: 4, run: 0, fast: false };
  }
  geo() {
    if (this._geo) return this._geo;
    // [thai, english, region, cx, cy] in the SVG's 0..1000 x 0..1814 space
    var P = [["พะเยา", "Phayao", "UpperNorth", 348, 163], ["เชียงราย", "Chiang Rai", "UpperNorth", 310, 90], ["แพร่", "Phrae", "UpperNorth", 333, 286], ["น่าน", "Nan", "UpperNorth", 423, 209], ["ตาก", "Tak", "LowwerNorth", 185, 463], ["สุโขทัย", "Sukhothai", "LowwerNorth", 292, 398], ["อุทัยธานี", "Uthai Thani", "LowwerNorth", 265, 627], ["กำแพงเพชร", "Kamphaeng Phet", "LowwerNorth", 271, 509], ["นครสวรรค์", "Nakhon Sawan", "LowwerNorth", 343, 587], ["เพชรบูรณ์", "Phetchabun", "LowwerNorth", 459, 516], ["พิษณุโลก", "Phitsanulok", "LowwerNorth", 389, 432], ["พิจิตร", "Phichit", "LowwerNorth", 365, 518], ["นครราชสีมา", "Nakhon Ratchasima", "Northeast", 571, 674], ["บุรีรัมย์", "Buriram", "Northeast", 669, 690], ["สมุทรสาคร", "Samut Sakhon", "West", 350, 839], ["สมุทรสงคราม", "Samut Songkhram", "West", 320, 860], ["สุพรรณบุรี", "Suphan Buri", "West", 313, 715], ["นครปฐม", "Nakhon Pathom", "West", 338, 797], ["ราชบุรี", "Ratchaburi", "West", 276, 843], ["บึงกาฬ", "Bueng Kan", "Northeast", 757, 293], ["กาญจนบุรี", "Kanchanaburi", "West", 215, 718], ["หนองบัวลำภู", "Nong Bua Lamphu", "Northeast", 593, 408], ["ลพบุรี", "Lopburi", "Central", 431, 655], ["ชัยภูมิ", "Chaiyaphum", "Northeast", 537, 545], ["สิงห์บุรี", "Sing Buri", "Central", 366, 679], ["พระนครศรีอยุธยา", "Phra Nakhon Si Ayutthaya", "Central", 387, 746], ["อำนาจเจริญ", "Amnat Charoen", "Northeast", 877, 562], ["อ่างทอง", "Ang Thong", "Central", 366, 713], ["อุบลราชธานี", "Ubon Ratchathani", "Northeast", 920, 646], ["ยโสธร", "Yasothon", "Northeast", 830, 561], ["นนทบุรี", "Nonthaburi", "Central", 371, 797], ["สุรินทร์", "Surin", "Northeast", 751, 682], ["ปทุมธานี", "Pathum Thani", "Central", 405, 780], ["กรุงเทพมหานคร", "Bangkok", "Central", 398, 815], ["ศรีสะเกษ", "Sisaket", "Northeast", 834, 685], ["สมุทรปราการ", "Samut Prakan", "Central", 408, 836], ["เพชรบุรี", "Phetchaburi", "West", 281, 913], ["ประจวบคีรีขันธ์", "Prachuap Khiri Khan", "West", 283, 1033], ["อุดรธานี", "Udon Thani", "Northeast", 659, 379], ["เลย", "Loei", "Northeast", 516, 381], ["ชลบุรี", "Chonburi", "East", 465, 884], ["ขอนแก่น", "Khon Kaen", "Northeast", 625, 500], ["ระนอง", "Ranong", "South", 174, 1269], ["ชุมพร", "Chumphon", "South", 216, 1224], ["ภูเก็ต", "Phuket", "South", 133, 1507], ["สุราษฎร์ธานี", "Surat Thani", "South", 220, 1378], ["กระบี่", "Krabi", "South", 210, 1487], ["มุกดาหาร", "Mukdahan", "Northeast", 851, 482], ["พังงา", "Phang Nga", "South", 142, 1423], ["สระแก้ว", "Sa Kaeo", "East", 596, 813], ["สกลนคร", "Sakon Nakhon", "Northeast", 770, 383], ["นครศรีธรรมราช", "Nakhon Si Thammarat", "South", 301, 1458], ["นครพนม", "Nakhon Phanom", "Northeast", 841, 384], ["ปราจีนบุรี", "Prachin Buri", "East", 517, 782], ["ร้อยเอ็ด", "Roi Et", "Northeast", 769, 559], ["นครนายก", "Nakhon Nayok", "East", 462, 762], ["กาฬสินธุ์", "Kalasin", "Northeast", 747, 474], ["ตราด", "Trat", "East", 619, 988], ["หนองคาย", "Nong Khai", "Northeast", 655, 317], ["ฉะเชิงเทรา", "Chachoengsao", "East", 491, 835], ["มหาสารคาม", "Maha Sarakham", "Northeast", 694, 549], ["ระยอง", "Rayong", "East", 492, 924], ["จันทบุรี", "Chanthaburi", "East", 573, 921], ["ชัยนาท", "Chainat", "Central", 329, 652], ["สระบุรี", "Saraburi", "Central", 444, 713], ["ลำปาง", "Lampang", "UpperNorth", 269, 271], ["อุตรดิตถ์", "Uttaradit", "UpperNorth", 386, 340], ["เชียงใหม่", "Chiang Mai", "UpperNorth", 177, 216], ["ลำพูน", "Lamphun", "UpperNorth", 204, 296], ["นราธิวาส", "Narathiwat", "South", 525, 1721], ["ปัตตานี", "Pattani", "South", 483, 1655], ["ยะลา", "Yala", "South", 468, 1720], ["ตรัง", "Trang", "South", 279, 1558], ["พัทลุง", "Phatthalung", "South", 334, 1561], ["สงขลา", "Songkhla", "South", 389, 1631], ["แม่ฮ่องสอน", "Mae Hong Son", "UpperNorth", 97, 214], ["สตูล", "Satun", "South", 317, 1643]];
    var byTh = {};
    P.forEach(function (p, i) { byTh[p[0]] = i; });
    this._geo = { P: P, byTh: byTh };
    return this._geo;
  }
  chapters() {
    var g = this.geo();
    var HQ = ["กาญจนบุรี", "นครปฐม", "สุพรรณบุรี", "ราชบุรี", "เพชรบุรี", "อุทัยธานี", "ชัยนาท", "ประจวบคีรีขันธ์", "สมุทรสงคราม", "สมุทรสาคร", "อ่างทอง", "ชุมพร", "ระยอง", "สมุทรปราการ", "นนทบุรี", "กรุงเทพมหานคร", "พระนครศรีอยุธยา", "ชลบุรี", "ปทุมธานี", "สิงห์บุรี", "ลพบุรี", "ฉะเชิงเทรา", "สระบุรี", "นครนายก", "ปราจีนบุรี", "นครราชสีมา", "นครสวรรค์", "สระแก้ว", "จันทบุรี", "ตราด", "บุรีรัมย์", "ขอนแก่น", "ชัยภูมิ", "มหาสารคาม", "อุดรธานี", "กาฬสินธุ์", "หนองบัวลำภู", "ร้อยเอ็ด", "หนองคาย", "สุรินทร์", "ยโสธร", "ศรีสะเกษ", "สุราษฎร์ธานี", "อุบลราชธานี", "ระนอง", "อำนาจเจริญ", "พิษณุโลก", "พิจิตร", "กำแพงเพชร", "สกลนคร", "มุกดาหาร", "นครพนม", "บึงกาฬ", "เพชรบูรณ์", "เลย", "ตาก", "สุโขทัย", "นครศรีธรรมราช", "กระบี่", "อุตรดิตถ์", "พังงา"];
    var REG = { UpperNorth: 'Upper North', LowwerNorth: 'Lower North', Northeast: 'Northeast', West: 'West', Central: 'Central', East: 'East', South: 'South' };
    var REP = { UpperNorth: 'อุตรดิตถ์', LowwerNorth: 'พิษณุโลก', Northeast: 'อุบลราชธานี', West: 'กาญจนบุรี', Central: 'ลพบุรี', East: 'จันทบุรี', South: 'นครศรีธรรมราช' };
    var count = {};
    HQ.forEach(function (th) { var r = g.P[g.byTh[th]][2]; count[r] = (count[r] || 0) + 1; });
    var hqArcs = Object.keys(REP).filter(function (r) { return count[r]; }).map(function (r) {
      return { to: REP[r], label: REG[r] + ' · ' + count[r], region: r, side: r === 'West' ? 'L' : null };
    });
    function en(th) { return g.P[g.byTh[th]][1]; }
    return [
      { period: 'May – Dec 2022', org: 'Charoen Pokphand', role: 'Regional Sales Lead, Traditional Trade', area: 'Based in Phetchabun · whole province', areaShort: 'Phetchabun',
        base: 'เพชรบูรณ์', arcs: [], impact: [],
        bullets: ['Led an 8-person team selling shrimp and chicken to traditional trade.', 'Owned the P&L: pricing, volume and channel mix.', 'Kept farms, logistics and last-mile delivery in sync.'],
        proof: '+35% revenue · 12.3M THB/mo',
        photos: [{"src": "assets/img/thumbs/cp22-roadshow.jpg", "full": "assets/img/cp22-roadshow.jpg", "alt": "Roadshow stall in Phetchabun"}, {"src": "assets/img/thumbs/cp22-market.jpg", "full": "assets/img/cp22-market.jpg", "alt": "Selling at a fresh market"}, {"src": "assets/img/thumbs/cp22-plant.jpg", "full": "assets/img/cp22-plant.jpg", "alt": "Visit to a processing plant"}] },
      { period: 'Jan – Dec 2023', org: 'Charoen Pokphand', role: 'Product Development, Egg & Shrimp', area: 'Based in Bangkok · 5 production provinces', areaShort: 'Bangkok → 5 provinces',
        base: 'กรุงเทพมหานคร',
        arcs: [{ to: 'นครนายก', label: 'Egg', tone: 'egg' }, { to: 'ลำปาง', label: 'Egg', tone: 'egg' }, { to: 'พิษณุโลก', label: 'Egg', tone: 'egg' }, { to: 'ระยอง', label: 'Shrimp', tone: 'shrimp' }, { to: 'เพชรบุรี', label: 'Shrimp', tone: 'shrimp' }],
        bullets: ['Found untapped price tiers and took them from concept to launch.', 'Egg work in Nakhon Nayok, Lampang and Phitsanulok; shrimp in Rayong and Phetchaburi.', 'Rolled out a good-better-best branded egg range.'],
        proof: 'Tiered egg range',
        photos: [{"src": "assets/img/thumbs/cp23-egg-range.jpg", "full": "assets/img/cp23-egg-range.jpg", "alt": "Tiered egg range on display"}, {"src": "assets/img/thumbs/cp23-market.jpg", "full": "assets/img/cp23-market.jpg", "alt": "Eggs at a fresh market"}, {"src": "assets/img/thumbs/cp-supply.jpg", "full": "assets/img/cp-supply.jpg", "alt": "Shrimp farm"}] },
      { period: 'Jan – Jun 2024', org: 'Charoen Pokphand', role: "Partnership Lead, Shop-in-Shop at Lotus's", area: "Based in Bangkok · Lotus's in 2 provinces", areaShort: 'Pathum Thani, Ayutthaya',
        base: 'กรุงเทพมหานคร',
        arcs: [{ to: 'ปทุมธานี', label: 'Pathum Thani' }, { to: 'พระนครศรีอยุธยา', label: 'Ayutthaya' }],
        bullets: ["Ran the partnership with Lotus's stores in Pathum Thani and Ayutthaya.", 'Designed promo mechanics for trial and repeat purchase.', 'Improved in-store execution to lift conversion.'],
        proof: '+25% category sales',
        photos: [{"src": "assets/img/thumbs/cp24-promo.jpg", "full": "assets/img/cp24-promo.jpg", "alt": "Promotion stand at Lotus’s"}, {"src": "assets/img/thumbs/cp24-instore.jpg", "full": "assets/img/cp24-instore.jpg", "alt": "In-store fresh counter"}, {"src": "assets/img/thumbs/cp24-shelf.jpg", "full": "assets/img/cp24-shelf.jpg", "alt": "Shelf layouts across stores"}] },
      { period: 'Sep 2024 – Feb 2025', org: 'C.J. Express', role: 'Field Operations, West–South', area: 'Based in Bangkok · 7 provinces', areaShort: '7 provinces',
        base: 'กรุงเทพมหานคร',
        arcs: ['สมุทรสาคร', 'ราชบุรี', 'เพชรบุรี', 'ประจวบคีรีขันธ์', 'ชุมพร', 'ระนอง', 'สุราษฎร์ธานี'].map(function (t) { return { to: t, label: en(t) }; }),
        bullets: ['Ran sales strategy and branch targets across 7 provinces.', "Set local campaigns against each territory's competitors.", 'Coordinated 30 people across ops, sales and logistics.'],
        proof: '7 provinces · team of 30',
        photos: [{"src": "assets/img/thumbs/cj24-fair.jpg", "full": "assets/img/cj24-fair.jpg", "alt": "Store fair at a CJ More branch"}, {"src": "assets/img/thumbs/cj24-store.jpg", "full": "assets/img/cj24-store.jpg", "alt": "Inside a CJ More branch on a busy day"}] },
      { period: 'Mar 2025 – now', org: 'C.J. Express', role: 'Operations Strategy, HQ', area: 'Based in Bangkok · every branch in ' + HQ.length + ' provinces', areaShort: HQ.length + ' provinces',
        base: 'กรุงเทพมหานคร', arcs: hqArcs, impact: HQ,
        bullets: ['Run sales targets, branch analytics and competitor intelligence for every branch.', 'Built the alerting that flags branches with sudden sales gaps.', 'Own new-branch data and automation since Oct 2026.'],
        proof: '~2,300 branches' }
    ];
  }
  renderVals() {
    var self = this;
    var g = this.geo();
    var data = this.chapters();
    var a = this.state.active;
    var cur = a == null ? null : data[a];
    var f = this.state.fast ? 0.55 : 1;
    var v = this.state.run % 2 ? 'B' : 'A';
    var DUR = 0.95 * f, GAP = 0.16 * f, LEAD = 0.25 * f;
    var TONES = { main: { stroke: '#0B6B43', fill: '#7FC29B', label: '#121614' }, egg: { stroke: '#C98A0B', fill: '#F2CF72', label: '#7A5200' }, shrimp: { stroke: '#D2553A', fill: '#F3A58F', label: '#A33A22' } };
    var C_BASE = '#0B6B43', C_HIT = '#7FC29B', C_OFF = '#DDE3DE', C_ALL = '#C7E3D2';
    var fl = { dur: (0.5 * f).toFixed(2) };
    for (var i = 0; i < g.P.length; i++) { fl['p' + i] = cur ? C_OFF : C_ALL; fl['t' + i] = 0; }
    var arcs = [], labels = [], base = null;
    if (cur) {
      var bi = g.byTh[cur.base], bp = g.P[bi];
      fl['p' + bi] = C_BASE;
      base = { x: (bp[3] / 1000 * 100).toFixed(2), y: (bp[4] / 1814 * 100).toFixed(2), name: bp[1] };
      var arrive = {};
      cur.arcs.forEach(function (arc, k) {
        var ti = g.byTh[arc.to], tp = g.P[ti];
        var x0 = bp[3], y0 = bp[4], x1 = tp[3], y1 = tp[4];
        var dist = Math.hypot(x1 - x0, y1 - y0);
        var cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - dist * 0.35 - 24;
        var d = 'M' + x0 + ' ' + y0 + ' Q' + cx.toFixed(0) + ' ' + cy.toFixed(0) + ' ' + x1 + ' ' + y1;
        var start = LEAD + k * GAP, end = start + DUR;
        var tone = TONES[arc.tone || 'main'];
        arcs.push({ d: d, disp: 'inline', stroke: tone.stroke,
          draw: 'draw' + v + ' ' + DUR.toFixed(2) + 's cubic-bezier(.45,.05,.35,1) ' + start.toFixed(2) + 's both',
          fly: 'fly' + v + ' ' + DUR.toFixed(2) + 's cubic-bezier(.45,.05,.35,1) ' + start.toFixed(2) + 's both' });
        labels.push({ px: x1 / 1000 * 100, py: y1 / 1814 * 100, text: arc.label, bg: tone.label, force: arc.side || null,
          anim: 'pop' + v + ' ' + (0.35 * f).toFixed(2) + 's ease-out ' + end.toFixed(2) + 's both' });
        if (ti !== bi) { fl['p' + ti] = tone.fill; fl['t' + ti] = end.toFixed(2); }
        if (arc.region) arrive[arc.region] = end;
      });
      (cur.impact || []).forEach(function (th) {
        var ti = g.byTh[th];
        if (ti === bi) return;
        fl['p' + ti] = C_HIT;
        var r = g.P[ti][2];
        fl['t' + ti] = (arrive[r] != null ? arrive[r] : LEAD).toFixed(2);
      });
    }
    var slots = {};
    // label layout: each label goes left or right of its province, then labels on the
    // same side are pushed apart vertically so none overlap; a leader line joins them.
    var GAPY = 4.6, OFFX = 7;
    labels.forEach(function (l) {
      // label width as % of a ~300px-wide map
      var w = (String(l.text).length * 6.4 + 16) / 300 * 100;
      l.w = w;
      if (l.force === 'L' && l.px - OFFX - w < 1) {
        // forced to the left but no room: pin the label to the left edge, just above its province
        l.side = 'L'; l.edge = true; l.ly = l.py - 6; return;
      }
      var side = l.px < 30 ? 'L' : 'R';
      if (side === 'L' && l.px - OFFX - w < 1) side = 'R';
      if (side === 'R' && l.px + OFFX + w > 99) side = 'L';
      l.side = side; l.ly = l.py;
    });
    ['L', 'R'].forEach(function (side) {
      var g = labels.filter(function (l) { return l.side === side && !l.edge; }).sort(function (a, b) { return a.py - b.py; });
      for (var q = 1; q < g.length; q++) if (g[q].ly < g[q - 1].ly + GAPY) g[q].ly = g[q - 1].ly + GAPY;
      var over = g.length ? g[g.length - 1].ly - 96 : 0;
      if (over > 0) g.forEach(function (l) { l.ly -= over; });
    });
    // cross-side pass: labels from opposite sides can still share a strip of the map
    labels.forEach(function (l) {
      var w = (String(l.text).length * 6.4 + 16) / 300 * 100;
      var lx = l.side === 'L' ? l.px - OFFX : l.px + OFFX;
      l.x0 = l.edge ? 1 : (l.side === 'L' ? lx - w : lx); l.x1 = l.x0 + w;
    });
    // the base pin is an obstacle too, so no label sits on top of it
    var placed = base ? [{ x0: parseFloat(base.x) - 4, x1: parseFloat(base.x) + 4, ly: parseFloat(base.y) }] : [];
    labels.slice().sort(function (a, b) { return a.ly - b.ly; }).forEach(function (l) {
      var moved = true, guard = 0;
      while (moved && guard++ < 20) {
        moved = false;
        placed.forEach(function (o) {
          if (l.x0 < o.x1 && o.x0 < l.x1 && Math.abs(l.ly - o.ly) < GAPY) { l.ly = o.ly + GAPY; moved = true; }
        });
      }
      placed.push(l);
    });
    labels = labels.map(function (l) {
      var lx = l.edge ? 1 : (l.side === 'L' ? l.px - OFFX : l.px + OFFX);
      var lineX = l.edge ? 1 + l.w : lx;
      return { x: lx.toFixed(2), y: l.ly.toFixed(2), tx: (l.side === 'L' && !l.edge) ? '-100%' : '0%', text: l.text, anim: l.anim, bg: l.bg,
        x1: (l.px * 10).toFixed(0), y1: (l.py * 18.14).toFixed(0), x2: (lineX * 10).toFixed(0), y2: (l.ly * 18.14).toFixed(0) };
    });
    for (var li = 0; li < 7; li++) slots['ln' + li] = labels[li] ? { x1: labels[li].x1, y1: labels[li].y1, x2: labels[li].x2, y2: labels[li].y2, disp: 'inline', anim: labels[li].anim } : { x1: 0, y1: 0, x2: 0, y2: 0, disp: 'none', anim: 'none' };
    for (var s = 0; s < 7; s++) slots['a' + s] = arcs[s] || { d: 'M0 0', disp: 'none', draw: 'none', fly: 'none', stroke: 'none' };
    var stops = data.map(function (c, i) {
      var act = i === a;
      return { n: i + 1, period: c.period, role: c.role, org: c.org, areaShort: c.areaShort, pressed: act,
        bg: act ? '#E6F2EB' : '#FFFFFF', border: act ? '#0B6B43' : '#DDE1DD', shadow: act ? '0 4px 14px rgba(11,107,67,0.14)' : '0 1px 2px rgba(18,22,20,0.04)',
        numBg: act ? '#0B6B43' : '#EEF1EE', numFg: act ? '#FFFFFF' : '#3B423E',
        goText: act ? 'Replay' : 'Play', goColor: act ? '#0B6B43' : '#5C645F',
        yearColor: act ? '#0B6B43' : '#5C645F',
        pick: function () { self.setState({ active: i, run: self.state.run + 1, fast: self.state.active === i }); } };
    });
    var nxt = a == null ? 0 : (a + 1) % data.length;
    var out = {
      stops: stops, fl: fl, labels: labels, base: base || { x: 0, y: 0, name: '' },
      hasBase: !!base, hasActive: !!cur, hasPhotos: !!(cur && cur.photos && cur.photos.length), photoCols: cur && cur.photos ? Math.max(2, Math.min(cur.photos.length, 3)) : 1,
      mapTitle: cur ? cur.period : 'Career map',
      mapCount: cur ? cur.areaShort : 'Pick a chapter',
      pop: cur || { bullets: [] },
      popAnim: 'pop' + v + ' ' + (0.4 * f).toFixed(2) + 's ease-out ' + (0.1 * f).toFixed(2) + 's both',
      nextLabel: nxt === 0 ? 'Back to start →' : 'Next: ' + data[nxt].period.split(' – ')[0] + ' →',
      next: function () { self.setState({ active: nxt, run: self.state.run + 1, fast: false }); },
      close: function () { self.setState({ active: null, run: self.state.run + 1, fast: false }); },
      others: [
        { name: 'Fair Registration System', desc: 'Area and regional managers book in-store fairs on a calendar, with booking windows, Excel bulk upload and HQ-configured special events. Four major versions so far.', stack: 'Apps Script · Sheets' },
        { name: 'Branch Analytics Map', desc: 'Network map with competitor layers, distance analysis and an AI assistant for one-off questions.', stack: 'Leaflet · OpenAI API' },
        { name: 'Sales Gap Alerting', desc: 'Daily BigQuery jobs compare each branch to its own baseline and flag sudden sales gaps the same day.', stack: 'BigQuery · Scheduled queries' },
        { name: 'Target Revise App', desc: 'Area teams move sales targets between branches within set limits.', stack: 'Apps Script · Sheets' },
        { name: 'LINE OA Multi-Agent Assistant', desc: 'Routes each field question to one of eight specialised agents inside LINE.', stack: 'LINE OA · LLM' },
        { name: 'Branch Zone Assignment', desc: 'Clusters the network into balanced zones for field-team coverage.', stack: 'Python · K-Means · Leaflet' }
      ],
      jobs: [
        { period: 'Sep 2024 – now', company: 'C.J. Express (CJ More)', role: 'Operations Strategy', line: 'Sales targets, branch analytics and competitor intelligence for the network, plus the internal tools behind them. Now owning new-branch data and automation.', proof: '~2,300 branches' },
        { period: 'Jan – Jun 2024', company: 'Charoen Pokphand', role: "Partnership Lead, Shop-in-Shop at Lotus's", line: 'Joint activation and promo mechanics for fresh products across store formats.', proof: '+25% category sales' },
        { period: 'Jan – Dec 2023', company: 'Charoen Pokphand', role: 'Product Development, Egg & Shrimp', line: 'Took new price-tier products from concept to launch, with GTM plans built on margin.', proof: 'Tiered egg range launched' },
        { period: 'May – Dec 2022', company: 'Charoen Pokphand', role: 'Regional Sales Lead, Phetchabun', line: 'Led an 8-person team with full P&L for shrimp and chicken in traditional trade.', proof: '+35% revenue, 12.3M THB/mo' }
      ]
    };
    for (var key in slots) out[key] = slots[key];
    return out;
  }
}


  var comp = new Component({});
  var $ = function (id) { return document.getElementById(id); };
  var last = null;

  function render() {
    var v = comp.renderVals();
    last = v;
    // province fills
    for (var i = 0; i < 77; i++) {
      var p = $('pv' + i);
      if (!p) continue;
      p.style.transition = 'fill ' + v.fl.dur + 's ease ' + v.fl['t' + i] + 's';
      p.setAttribute('fill', v.fl['p' + i]);
    }
    // arcs and leader lines (re-rendered so their animations restart)
    $('arcs').innerHTML = fill(T.arcs, v);
    $('labels').innerHTML = v.labels.map(function (l) { return fill(T.labels, { l: l }); }).join('');
    $('basewrap').innerHTML = v.hasBase ? fill(T.base, v) : '';
    var bullets = (v.pop.bullets || []).map(function (b) { return '<li style="margin-bottom: 4px">' + esc(b) + '</li>'; }).join('');
    var k = 0;
    var photos = v.hasPhotos ? '<div style="display: grid; grid-template-columns: repeat(' + v.photoCols + ', minmax(0, 1fr)); gap: 6px; margin: 0 0 12px">' +
      v.pop.photos.map(function (ph) {
        return '<button type="button" data-photo="' + (k++) + '" aria-label="Open photo: ' + esc(ph.alt) + '" style="display: block; width: 100%; padding: 0; border: 0; cursor: zoom-in; aspect-ratio: 4 / 3; border-radius: 6px; overflow: hidden; background: #EEF1EE">' +
          '<img src="' + esc(ph.src) + '" alt="' + esc(ph.alt) + '" decoding="async" style="width: 100%; height: 100%; object-fit: cover; display: block"></button>';
      }).join('') + '</div>' : '';
    $('card').innerHTML = v.hasActive ? fill(T.card, Object.assign({}, v, { bulletsHtml: bullets, photosHtml: photos })) : '';
    $('journey').innerHTML = v.stops.map(function (s, i) { s.i = i; return fill(T.stops, { s: s }); }).join('');
  }

  // smooth scroll for in-page links (falls back to a jump when the visitor prefers reduced motion)
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href').slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + id);
    });
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pick]');
    if (b && last) { last.stops[+b.getAttribute('data-pick')].pick(); return; }
    var ph = e.target.closest('[data-photo]');
    if (ph && last && last.pop.photos) { openPhoto(last.pop.photos, +ph.getAttribute('data-photo'), ph); return; }
    var c = e.target.closest('[data-action="close"]');
    if (c && last) last.close();
  });

  // "Also built" list (static)
  var others = comp.renderVals().others || [];
  $('others').innerHTML = others.map(function (o) { return fill(T.others, { o: o }); }).join('');

  // Decision Lab cases (js/cases.js); section stays hidden while the list is empty
  var cases = (window.CASES || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  if (cases.length) {
    $('cases').hidden = false;
    $('cases-grid').innerHTML = cases.map(function (c) {
      return '<a href="case.html?id=' + encodeURIComponent(c.id) + '" style="display: block; background: #FFFFFF; border: 1px solid #DDE1DD; border-radius: 12px; padding: 20px; color: #121614; text-decoration: none">' +
        '<div style="font-size: 13px; color: #0B6B43; font-weight: 600; margin-bottom: 6px">' + esc(c.domain) + ' · ' + esc(c.company) + (c.year ? ' ' + esc(c.year) : '') + '</div>' +
        '<div style="font-family: \'Space Grotesk\', sans-serif; font-weight: 600; font-size: 20px; line-height: 1.2; margin-bottom: 8px">' + esc(c.title) + '</div>' +
        '<div style="font-size: 15px; color: #3B423E">' + esc(c.hook) + '</div></a>';
    }).join('');
  }


  /* ---------- photo lightbox ---------- */
  var lb = $('lightbox'), lbImg = $('lb-img'), lbCap = $('lb-cap'), lbPrev = $('lb-prev'), lbNext = $('lb-next');
  var lbList = [], lbIdx = 0, lbFrom = null;
  function showPhoto() {
    var ph = lbList[lbIdx];
    lbImg.src = ph.full; lbImg.alt = ph.alt;
    lbCap.textContent = ph.alt + (lbList.length > 1 ? '  ·  ' + (lbIdx + 1) + ' / ' + lbList.length : '');
    lbPrev.hidden = lbNext.hidden = lbList.length < 2;
  }
  function openPhoto(list, i, from) {
    lbList = list; lbIdx = i; lbFrom = from;
    showPhoto();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    $('lb-close').focus();
  }
  function closePhoto() {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lbFrom && document.body.contains(lbFrom)) lbFrom.focus();
  }
  function step(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showPhoto(); }
  $('lb-close').addEventListener('click', closePhoto);
  lbPrev.addEventListener('click', function () { step(-1); });
  lbNext.addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closePhoto(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closePhoto();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'Tab') {
      // keep focus inside the lightbox
      var f = [lbPrev, lbNext, $('lb-close')].filter(function (b) { return !b.hidden; });
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  /* ---------- preload: thumbnails now, full photos once the page is idle ---------- */
  var allPhotos = [];
  comp.chapters().forEach(function (c) { (c.photos || []).forEach(function (ph) { allPhotos.push(ph); }); });
  allPhotos.forEach(function (ph) { var im = new Image(); im.src = ph.src; });
  function preloadFull() { allPhotos.forEach(function (ph) { var im = new Image(); im.src = ph.full; }); }
  window.addEventListener('load', function () {
    if ('requestIdleCallback' in window) requestIdleCallback(preloadFull, { timeout: 3000 });
    else setTimeout(preloadFull, 1500);
  });

  render();
})();
