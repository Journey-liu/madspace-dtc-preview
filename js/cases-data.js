/* MADSPACE case dataset - single source of truth, rebuilt strictly from 2026 PPT p58-71 ranking. */
window.MS_CASES = (function () {
  var P = { ks: 'kickstarter', igg: 'indiegogo', mk: 'makuake', fv: 'flyingv', zz: 'zeczec', shopify: 'shopify', wadiz: 'wadiz', gf: '' };
  var PL = { ks: 'Kickstarter', igg: 'Indiegogo', mk: 'Makuake', fv: 'flyingV', zz: 'ZecZec', shopify: 'Shopify', wadiz: 'Wadiz', gf: 'GREEN FUNDING' };

  var F = {
    igg2021_copy: { 'zh-cn': '2021 年度最佳文案奖', 'zh-tw': '2021 年度最佳文案獎', en: '2021 Best Copy Award', ja: '2021 ベストコピー賞' },
    igg2023_copy: { 'zh-cn': '2023 年度最佳文案奖', 'zh-tw': '2023 年度最佳文案獎', en: '2023 Best Copy Award', ja: '2023 ベストコピー賞' },
    jp_record: { 'zh-cn': '日本众筹金额纪录', 'zh-tw': '日本眾籌金額紀錄', en: 'Japan Crowdfunding Record', ja: '日本クラファン歴代記録' },
    jp_cam_no1: { 'zh-cn': '相机类目历史第一', 'zh-tw': '相機類別歷史第一', en: 'Camera Category No.1', ja: 'カメラ部門 歴代1位' },
    jp_wear_no1: { 'zh-cn': '智能穿戴历史第一', 'zh-tw': '智慧穿戴歷史第一', en: 'Wearables No.1', ja: 'ウェアラブル 歴代1位' },
    jp_glass_no1: { 'zh-cn': '智能眼镜历史第一', 'zh-tw': '智慧眼鏡歷史第一', en: 'Smart Glasses No.1', ja: 'スマートグラス 歴代1位' },
    jp_robot_no1: { 'zh-cn': '机器人类目历史第一', 'zh-tw': '機器人類別歷史第一', en: 'Robotics No.1', ja: 'ロボット部門 歴代1位' },
    tw_2022: { 'zh-cn': '2022 台湾募资第一', 'zh-tw': '2022 台灣募資第一', en: 'Taiwan No.1 · 2022', ja: '台湾募集額1位 · 2022' },
    tw_2020: { 'zh-cn': '2020 台湾募资第一', 'zh-tw': '2020 台灣募資第一', en: 'Taiwan No.1 · 2020', ja: '台湾募集額1位 · 2020' },
    tw_pet_no1: { 'zh-cn': '宠物类目台湾第一', 'zh-tw': '寵物類別台灣第一', en: 'Pet Category · Taiwan No.1', ja: 'ペット部門 台湾1位' },
    kr_tech_no1: { 'zh-cn': '韩国科技类目第一', 'zh-tw': '韓國科技類別第一', en: 'Korea Tech Category No.1', ja: '韓国テック部門1位' },
  };
  var GOLD = ['igg2021_copy','igg2023_copy'];

  var featured = [
    { slug:'nasync', brand:'UGREEN', name:'NASync', amt:'¥1,022,625,414', plats:['gf'], logo:'ugreen', flag:'jp_record', url:'https://greenfunding.jp/focal/projects/8650' },
    { slug:'rokid-glasses', brand:'Rokid', name:'Rokid Glasses', amt:'US$3,633,205', plats:['ks'], logo:'rokid', url:'https://www.kickstarter.com/projects/rokid/new-rokid-glassesworlds-lighest-full-function-ai-glasses' },
    { slug:'monster-x', brand:'ALLPOWERS', name:'Monster X', amt:'¥373,325,800', plats:['mk'], logo:'allpowers', flag:'jp_record', url:'https://www.makuake.com/project/monster_x/?from=keywordsearch&keyword=monster%20X&disp_order=1' },
    { slug:'deebot-x1', brand:'ECOVACS', name:'DEEBOT X1', amt:'NT$112,885,672', plats:['fv'], logo:'ecovacs', flag:'tw_2022', url:'https://www.flyingv.cc/projects/31447' },
    { slug:'walkingpad-r1', brand:'WalkingPad', name:'R1 Pro', amt:'US$1,522,699', plats:['igg'], logo:'walkingpad', url:'https://www.indiegogo.com/en/projects/xiaomicrowdfunding/walkingpad-r1-pro-the-best-gym-alternative' },
    { slug:'hoverair-x1', brand:'HOVERAir', name:'X1 SMART', amt:'¥212,410,602', plats:['mk'], logo:'hoverair', flag:'jp_cam_no1', url:'https://www.makuake.com/project/hover/' },
    { slug:'aiwatch', brand:'iFLYTEK', name:'AIWATCH', amt:'¥170,927,660', plats:['mk'], logo:'iflytek', flag:'jp_wear_no1', url:'https://www.makuake.com/project/iflytek_aiwtch/' },
    { slug:'looi', brand:'LOOI', name:'LOOI', amt:'¥79,177,200', plats:['mk'], logo:'looi', flag:'jp_robot_no1', url:'https://www.makuake.com/project/looirobot/' },
    { slug:'petsnowy-snow', brand:'PetSnowy', name:'SNOW+', amt:'NT$31,557,152', plats:['fv'], logo:'petsnowy', flag:'tw_pet_no1', url:'https://www.flyingv.cc/projects/34163?ref=search' },
    { slug:'dnsys-x1', brand:'dnsys', name:'X1 Exoskeleton', amt:'US$1,188,887', plats:['ks'], logo:'dnsys', url:'https://www.kickstarter.com/projects/dnsys/dnsys-x1-exoskeleton-unleash-superhuman-athletic-potential' },
  ];

  // US & Europe (Kickstarter / Indiegogo / Shopify) - PPT p58-62 order
  var us = [
    { slug:'rokid-glasses', brand:'Rokid', name:'Rokid Glasses', amt:'US$3,633,205', plats:['ks'], logo:'rokid', url:'https://www.kickstarter.com/projects/rokid/new-rokid-glassesworlds-lighest-full-function-ai-glasses' },
    { slug:'monster-x', brand:'ALLPOWERS', name:'Monster X', amt:'US$2,051,250', plats:['igg'], logo:'allpowers', url:'https://www.indiegogo.com/en/projects/allpowersteam/monster-x-the-future-of-portable-power-stations' },
    { slug:'walkingpad-r1', brand:'WalkingPad', name:'R1 Pro', amt:'US$1,522,699', plats:['igg'], logo:'walkingpad', url:'https://www.indiegogo.com/en/projects/xiaomicrowdfunding/walkingpad-r1-pro-the-best-gym-alternative' },
    { slug:'dnsys-x1', brand:'dnsys', name:'X1 Exoskeleton', amt:'US$1,188,887', plats:['ks'], logo:'dnsys', url:'https://www.kickstarter.com/projects/dnsys/dnsys-x1-exoskeleton-unleash-superhuman-athletic-potential' },
    { slug:'rokid-ar-lite', brand:'Rokid', name:'AR Lite', amt:'US$1,158,200', plats:['ks'], logo:'rokid', url:'https://www.kickstarter.com/projects/rokid/rokid-ar-lite' },
    { slug:'feiyu-pocket-3', brand:'FeiyuTech', name:'Pocket 3', amt:'US$1,090,214', plats:['ks'], logo:'feiyutech', url:'https://www.kickstarter.com/projects/feiyutech/feiyu-pocket-3-compact-and-versatile-3-axis-gimbal-camera' },
    { slug:'leoch', brand:'Leoch', name:'Leoch', amt:'US$1,059,294', plats:['igg'], logo:'leoch', url:'https://www.indiegogo.com/en/projects/leoch/leoch-the-next-generation-battery-power-station' },
    { slug:'moka-4k', brand:'Mokacam', name:'Moka 4K', amt:'US$1,053,550', plats:['igg'], logo:'mokacam', url:'https://www.indiegogo.com/en/projects/mokacam/alpha3-the-most-advanced-4k-action-camera-ever' },
    { slug:'irmo-m1', brand:'IRMO', name:'M1 Exoskeleton', amt:'US$1,112,581', plats:['ks'], logo:'irmo', url:'https://www.kickstarter.com/projects/irmoglobal/irmo-m1-worlds-first-vision-navigate-exoskeleton' },
    { slug:'inmo-go3', brand:'INMO', name:'GO3', amt:'US$1,035,332', plats:['ks'], logo:'inmo', url:'https://www.kickstarter.com/projects/inmo-go3-ai-glasses/everyday-wear-ai-glasses' },
    { slug:'hengbot-sirius', brand:'Hengbot', name:'Sirius', amt:'US$880,612', plats:['ks'], logo:'hengbot', url:'https://www.kickstarter.com/projects/hengbot/sirius-the-worlds-most-dynamic-robotic-dog-for-endless-fun' },
    { slug:'hyperdisk', brand:'Hyperdisk', name:'Hyperdisk', amt:'US$782,343', plats:['ks'], logo:'hyperdisk', url:'https://www.kickstarter.com/projects/hyperdisk/hyperdisk-probably-the-smallest-and-fastest-portable-ssd' },
    { slug:'whale-3d', brand:'3DMakerpro', name:'Whale', amt:'US$752,034', plats:['shopify'], logo:'3dmakerpro', url:'https://store.3dmakerpro.com/products/whale' },
    { slug:'yashica-fxd', brand:'YASHICA', name:'FX-D', amt:'US$745,175', plats:['ks'], logo:'yashica', url:'https://www.kickstarter.com/projects/1940283777/yashica-fx-d-camera-blending-film-aesthetics-and-digital-ease' },
    { slug:'purobot-ultra', brand:'PETKIT', name:'PUROBOT ULTRA', amt:'US$618,706', plats:['igg'], logo:'petkit', url:'https://www.indiegogo.com/en/projects/petkit/petkit-purobot-ultra-the-ai-powered-litter-box' },
    { slug:'hoorii-clawstage', brand:'Hoorii', name:'ClawStage', amt:'US$608,372', plats:['ks'], logo:'hoorii', url:'https://www.kickstarter.com/projects/hoorii/hoorii-stage-your-proactive-smart-personalized-companion-hub' },
    { slug:'monster-pro', brand:'ALLPOWERS', name:'Monster Pro', amt:'US$578,882', plats:['igg'], logo:'allpowers', url:'https://www.indiegogo.com/en/projects/allpowersteam/s5000-most-versatile-portable-home-battery' },
    { slug:'nagualep', brand:'Nagualep', name:'Nagualep', amt:'US$493,601', plats:['igg'], logo:'nagualep', flag:'igg2021_copy', url:'https://www.indiegogo.com/en/projects/nagualep-27346668/nagual-turn-home-waste-into-fertilizer-in-1-5hrs' },
    { slug:'moka-alpha4k', brand:'Mokacam', name:'Alpha 4K', amt:'US$468,638', plats:['igg'], logo:'mokacam', url:'https://www.indiegogo.com/en/projects/mokacam/alpha3-the-most-advanced-4k-action-camera-ever' },
    { slug:'scorp-mini', brand:'FeiyuTech', name:'Scorp mini', amt:'US$460,318', plats:['ks'], logo:'feiyutech', url:'https://www.kickstarter.com/projects/feiyutech/feiyutech-scorp-mini-4-in-1-gimbal-to-meet-all-your-needs' },
    { slug:'ortur-h20', brand:'ORTUR', name:'H20', amt:'US$441,605', plats:['ks'], logo:'ortur', url:'https://www.kickstarter.com/projects/ortur/ortur-h20-the-worlds-most-powerful-laser-engraver' },
    { slug:'inkjoy-frame', brand:'InkJoy', name:'InkJoy Frame', amt:'US$413,574', plats:['ks'], logo:'inkjoy', url:'https://www.kickstarter.com/projects/inkjoy/inkjoy-finally-a-true-paper-like-matte-finish-epaper-canvas' },
    { slug:'tecno-pocketgo', brand:'TECNO', name:'Pocket GO', amt:'US$400,288', plats:['ks'], logo:'tecno', url:'https://www.kickstarter.com/projects/tecno-pocketgo/worlds-first-ar-windows-11-gaming-handheld-computer' },
    { slug:'litheli-w1pro', brand:'Litheli', name:'W1 PRO', amt:'US$373,109', plats:['igg'], logo:'litheli', flag:'igg2023_copy', url:'https://www.indiegogo.com/en/projects/litheli/litheli-electric-utility-wagon-with-power-bank' },
    { slug:'smartmi-p1', brand:'smartmi', name:'P1', amt:'US$354,084', plats:['igg'], logo:'smartmi', url:'https://www.indiegogo.com/en/projects/smartmi-25638554/smartmi-p1-purifier-cleaner-freshen-air-in-10-mins' },
  ];

  // Japan (Makuake) - PPT p63-67 order
  var jp = [
    { slug:'nasync', brand:'UGREEN', name:'NASync', amt:'¥1,022,625,414', plats:['gf'], logo:'ugreen', flag:'jp_record', url:'https://greenfunding.jp/focal/projects/8650' },
    { slug:'monster-x', brand:'ALLPOWERS', name:'Monster X', amt:'¥373,325,800', plats:['mk'], logo:'allpowers', flag:'jp_record', url:'https://www.makuake.com/project/monster_x/?from=keywordsearch&keyword=monster%20X&disp_order=1' },
    { slug:'hoverair-x1', brand:'HOVERAir', name:'X1 SMART', amt:'¥212,410,602', plats:['mk'], logo:'hoverair', flag:'jp_cam_no1', url:'https://www.makuake.com/project/hover/' },
    { slug:'code27', brand:'CODE27', name:'CODE27', amt:'¥215,524,600', plats:['mk'], logo:'code27', url:'https://www.makuake.com/project/code27/' },
    { slug:'tcl-note-a1', brand:'TCL', name:'Note A1', amt:'¥188,052,430', plats:['mk'], logo:'tcl', url:'https://www.makuake.com/project/tclnotea1/' },
    { slug:'nomo-q11', brand:'neabot', name:'NoMo Q11', amt:'¥183,885,780', plats:['mk'], logo:'neabot', url:'https://www.makuake.com/project/neabot_q11/' },
    { slug:'aiwatch', brand:'iFLYTEK', name:'AIWATCH', amt:'¥170,927,660', plats:['mk'], logo:'iflytek', flag:'jp_wear_no1', url:'https://www.makuake.com/project/iflytek_aiwtch/' },
    { slug:'halliday-ai-glass', brand:'Halliday', name:'AI Glass', amt:'¥161,308,420', plats:['mk'], logo:'halliday', flag:'jp_glass_no1', url:'https://www.makuake.com/project/halliday/' },
    { slug:'ainote-air2', brand:'iFLYTEK', name:'AINOTE Air2', amt:'¥129,557,650', plats:['mk'], logo:'iflytek', url:'https://www.makuake.com/project/ainote_air2/' },
    { slug:'hidock-p1', brand:'HiDock', name:'P1', amt:'¥121,346,380', plats:['mk'], logo:'hidock', url:'https://www.makuake.com/project/hidock_p1/' },
    { slug:'carvera-air', brand:'MAKERA', name:'Carvera Air', amt:'¥93,085,800', plats:['mk'], logo:'makera', url:'https://www.makuake.com/project/carvera_air/' },
    { slug:'feiyu-pocket-2s', brand:'FeiyuTech', name:'Pocket 2S', amt:'¥82,892,723', plats:['mk'], logo:'feiyutech', url:'https://www.makuake.com/project/feiyutech/' },
    { slug:'looi', brand:'LOOI', name:'LOOI', amt:'¥79,177,200', plats:['mk'], logo:'looi', flag:'jp_robot_no1', url:'https://www.makuake.com/project/looirobot/' },
    { slug:'lopeto', brand:'ropet', name:'lopeto', amt:'¥76,075,420', plats:['mk'], logo:'ropet', url:'https://www.makuake.com/project/lopeto/' },
    { slug:'cr-scan-lizard', brand:'CREALITY', name:'CR-Scan Lizard', amt:'¥72,578,940', plats:['mk'], logo:'creality', url:'https://www.makuake.com/project/creality/' },
    { slug:'mirror-fit', brand:'MIRROR FIT', name:'MIRROR FIT', amt:'¥67,016,215', plats:['mk'], logo:'mirror-fit', url:'https://www.makuake.com/project/mirrorfit/' },
    { slug:'loona', brand:'Loona', name:'Loona', amt:'¥56,466,983', plats:['mk'], logo:'loona', url:'https://www.makuake.com/project/loona/' },
    { slug:'goovis-g3max', brand:'GOOVIS', name:'G3 MAX', amt:'¥56,089,000', plats:['mk'], logo:'goovis', url:'https://www.makuake.com/project/goovis/' },
    { slug:'frozenpack', brand:'Litheli', name:'FrozenPack', amt:'¥53,567,480', plats:['mk'], logo:'litheli', url:'https://www.makuake.com/project/frozenpackwild/' },
    { slug:'frozenpack-wild', brand:'Litheli', name:'FrozenPack Wild', amt:'¥45,622,040', plats:['mk'], logo:'litheli', url:'https://www.makuake.com/project/frozenpackwild/' },
    { slug:'dreame-x30', brand:'DREAME', name:'X30 ULTRA', amt:'¥42,902,408', plats:['mk'], logo:'dreame', url:'https://www.makuake.com/project/dreamebot_x30_ultra/' },
    { slug:'udcap-vr', brand:'UDCAP', name:'VR Glove', amt:'¥41,798,251', plats:['mk'], logo:'udcap', url:'https://www.makuake.com/project/udcap/' },
    { slug:'whale-3d', brand:'3DMakerpro', name:'Whale', amt:'¥41,510,240', plats:['mk'], logo:'3dmakerpro', url:'https://www.makuake.com/project/3dmakerpro/' },
    { slug:'nagualep', brand:'Nagualep', name:'Nagualep', amt:'¥41,463,330', plats:['mk'], logo:'nagualep', url:'https://www.makuake.com/project/nagualep/' },
    { slug:'segway-cube', brand:'Segway-Ninebot', name:'Cube 1000', amt:'¥40,771,920', plats:['mk'], logo:'segway', url:'https://www.makuake.com/project/segway_cube/' },
  ];

  // Taiwan (flyingV / ZecZec) - PPT p68-70 order
  var tw = [
    { slug:'deebot-x1', brand:'ECOVACS', name:'DEEBOT X1', amt:'NT$112,885,672', plats:['fv'], logo:'ecovacs', flag:'tw_2022', url:'https://www.flyingv.cc/projects/31447' },
    { slug:'deebot-t8', brand:'ECOVACS', name:'DEEBOT T8', amt:'NT$53,120,464', plats:['fv'], logo:'ecovacs', flag:'tw_2020', url:'https://www.flyingv.cc/projects/26166?ref=search' },
    { slug:'hoverair-x1', brand:'HOVERAir', name:'X1 SMART', amt:'NT$33,536,825', plats:['fv'], logo:'hoverair', url:'https://www.flyingv.cc/projects/35365' },
    { slug:'petsnowy-snow', brand:'PetSnowy', name:'SNOW+', amt:'NT$31,557,152', plats:['fv'], logo:'petsnowy', flag:'tw_pet_no1', url:'https://www.flyingv.cc/projects/34163?ref=search' },
    { slug:'mokacam-alpha3', brand:'Mokacam', name:'Alpha3', amt:'NT$24,870,280', plats:['zz'], logo:'mokacam', url:'https://www.zeczec.com/projects/mokacam-alpha3-flip' },
    { slug:'furbulous-box', brand:'FURBULOUS', name:'Furbulous BOX', amt:'NT$20,103,845', plats:['fv'], logo:'furbulous', url:'https://www.flyingv.cc/projects/33473' },
    { slug:'nomo-q11', brand:'neabot', name:'NoMo Q11', amt:'NT$13,161,170', plats:['fv'], logo:'neabot', url:'https://www.flyingv.cc/projects/29706?ref=search' },
    { slug:'feiyu-pocket-3', brand:'FeiyuTech', name:'Pocket 3', amt:'NT$10,500,351', plats:['fv'], logo:'feiyutech', url:'https://www.flyingv.cc/projects/33561?ref=search' },
    { slug:'carvera-air', brand:'MAKERA', name:'Carvera Air', amt:'NT$10,174,040', plats:['zz'], logo:'makera', url:'https://www.zeczec.com/projects/makera-carvera-air-cnc' },
    { slug:'ainote-air2', brand:'iFLYTEK', name:'AINOTE Air 2', amt:'NT$8,140,628', plats:['fv'], logo:'iflytek', url:'https://www.flyingv.cc/projects/36630' },
    { slug:'lava-genie', brand:'LAVA MUSIC', name:'GENIE', amt:'NT$7,983,471', plats:['fv'], logo:'lava-music', url:'https://www.flyingv.cc/projects/35979' },
    { slug:'lalahome-realscooper', brand:'LALAHOME', name:'RealScooper', amt:'NT$7,145,044', plats:['zz'], logo:'lalahome', url:'https://www.zeczec.com/projects/lalahome-realscooper' },
    { slug:'ecovacs-n8', brand:'ECOVACS', name:'N8', amt:'NT$5,293,366', plats:['fv'], logo:'ecovacs', url:'https://www.flyingv.cc/projects/27162' },
    { slug:'cr-scan-lizard', brand:'CREALITY', name:'CR-Scan Lizard', amt:'NT$4,725,000', plats:['fv'], logo:'creality', url:'https://www.flyingv.cc/projects/31506' },
    { slug:'lava-me-4', brand:'LAVA MUSIC', name:'LAVA ME 4', amt:'NT$4,156,663', plats:['fv'], logo:'lava-music', url:'https://www.flyingv.cc/projects/34502' },
  ];

  // Korea (Wadiz) - PPT p71
  var kr = [
    { slug:'nasync', brand:'UGREEN', name:'NASync', amt:'₩2,386,783,550', plats:['wadiz'], logo:'ugreen', flag:'kr_tech_no1', url:'https://www.wadiz.kr/funding/373683' },
  ];

  var media = [
    ['forbes','Forbes'],['wsj','The Wall Street Journal'],['nytimes','The New York Times'],
    ['bloomberg-businessweek','Bloomberg Businessweek'],['business-insider','Business Insider'],
    ['usa-today','USA Today'],['financial-times','Financial Times'],['fox-business','Fox Business'],
    ['times-of-india','The Times of India'],['ap','Associated Press'],['yahoo','Yahoo'],
    ['product-hunt','Product Hunt'],['wired','WIRED'],['the-verge','The Verge'],['cnet','CNET'],
    ['engadget','Engadget'],['digital-trends','Digital Trends'],['mashable','Mashable'],
    ['techcrunch','TechCrunch'],['techradar','TechRadar'],['gizmodo','Gizmodo'],['tnw','The Next Web'],
    ['pcmag','PCMag'],['zdnet','ZDNET'],['slashgear','SlashGear'],['toms-guide',"Tom's Guide"],
    ['toms-hardware',"Tom's Hardware"],['xda','XDA'],['android-authority','Android Authority'],
    ['ubergizmo','Ubergizmo'],['techlicious','Techlicious'],['electronic-design','Electronic Design'],
    ['digifoto-pro','DIGIFOTO Pro'],['4kshooters','4K Shooters'],['gamerspack','GamersPack'],
    ['gigadgets','Gigadgets'],['gizmag','Gizmag'],['funkykit','FunkyKit'],['trend-hunter','Trend Hunter'],
    ['travelpulse','TravelPulse'],['rtl-news','RTL News'],['digital-times','Digital Times']
  ];
  var moreLabel = { 'zh-cn': ['展开全部媒体', '收起'], 'zh-tw': ['展開全部媒體', '收起'],
    en: ['Show all media', 'Show less'], ja: ['すべてのメディアを表示', '閉じる'] };

  return { P: P, PL: PL, F: F, GOLD: GOLD, L: null,
    sets: { featured: featured, us: us, jp: jp, tw: tw, kr: kr },
    media: media, moreLabel: moreLabel };
})();
