// Andhra Pradesh places by district (175 places). Keys are district slugs
// matching slugifyDistrict in StateDetail.jsx. Live routes are matched to places via getRoutesForPlaces:
// districts with no live routes yet show only their places list.

export const CATEGORIES = [
  "Temples",
  "Beaches",
  "Hill Stations & Nature",
  "Waterfalls",
  "Heritage / Forts / Caves",
  "Wildlife / Lakes",
  "Instagram / Hidden Gems",
];

const TEMPLES = "Temples";
const BEACHES = "Beaches";
const HILLS = "Hill Stations & Nature";
const WATERFALLS = "Waterfalls";
const HERITAGE = "Heritage / Forts / Caves";
const WILDLIFE = "Wildlife / Lakes";
const HIDDEN = "Instagram / Hidden Gems";

export const ANDHRA_PRADESH_PLACES = {
  "srikakulam": [
    { name: "Arasavalli \u2014 Surya Temple", category: TEMPLES },
    { name: "Srikurmam Temple", category: TEMPLES },
    { name: "Sri Mukhalingam Temple", category: TEMPLES },
    { name: "Kalingapatnam Beach", category: BEACHES },
    { name: "Baruva Beach", category: BEACHES },
    { name: "Salihundam Buddhist Site", category: HERITAGE },
    { name: "Telineelapuram Bird Sanctuary", category: WILDLIFE },
  ],
  "parvathipuram-manyam": [
    { name: "Thotapalli Barrage", category: WILDLIFE },
    { name: "Thotapalli Kodandarama Temple", category: TEMPLES },
    { name: "Thonam Waterfalls", category: WATERFALLS },
    { name: "Jonnada Waterfalls", category: WATERFALLS },
    { name: "Tadikonda Waterfalls", category: WATERFALLS },
    { name: "Lodda Waterfall", category: WATERFALLS },
    { name: "Moganali Waterfall", category: WATERFALLS },
    { name: "Gummalakshmipuram Tribal Hills", category: HILLS },
    { name: "Kaasi Visweswara Temple", category: TEMPLES },
    { name: "Polamamba Ammavari Temple", category: TEMPLES },
    { name: "Neelakantha Swamy Temple", category: TEMPLES },
    { name: "Mallikarjuna Swamy Temple", category: TEMPLES },
    { name: "Jhanjavathi Rubber Dam", category: WILDLIFE },
    { name: "ITDA Park, Parvathipuram", category: HILLS },
  ],
  "vizianagaram": [
    { name: "Bobbili Fort", category: HERITAGE },
    { name: "Vizianagaram Fort", category: HERITAGE },
    { name: "Ramatheertham", category: TEMPLES },
    { name: "Punyagiri", category: TEMPLES },
  ],
  "visakhapatnam": [
    { name: "Simhachalam Temple", category: TEMPLES },
    { name: "Kailasagiri", category: HILLS },
    { name: "Yarada Hills", category: HILLS },
    { name: "Rushikonda Beach", category: BEACHES },
    { name: "RK Beach", category: BEACHES },
    { name: "Yarada Beach", category: BEACHES },
    { name: "Bheemili Beach", category: BEACHES },
    { name: "Lawson's Bay", category: BEACHES },
    { name: "Appikonda Beach", category: BEACHES },
    { name: "Bavikonda Buddhist Site", category: HERITAGE },
    { name: "Thotlakonda Buddhist Site", category: HERITAGE },
    { name: "Kambalakonda Wildlife Sanctuary", category: WILDLIFE },
    { name: "Dolphin's Nose", category: HIDDEN },
    { name: "Submarine Museum \u2014 INS Kursura", category: HIDDEN },
    { name: "TU-142 Aircraft Museum", category: HIDDEN },
    { name: "Kailasagiri Ropeway", category: HIDDEN },
    { name: "Tenneti Park", category: HIDDEN },
    { name: "Ross Hill", category: HIDDEN },
    { name: "Visakhapatnam Fishing Harbour", category: HIDDEN },
    { name: "Mudasarlova Park", category: HIDDEN },
  ],
  "alluri-sitharama-raju": [
    { name: "Araku Valley", category: HILLS },
    { name: "Lambasingi", category: HILLS },
    { name: "Ananthagiri Hills", category: HILLS },
    { name: "Vanjangi", category: HILLS },
    { name: "Chintapalli", category: HILLS },
    { name: "Paderu", category: HILLS },
    { name: "Galikonda Viewpoint", category: HILLS },
    { name: "Dumbriguda", category: HILLS },
    { name: "Maredumilli", category: HILLS },
    { name: "Katiki Waterfalls", category: WATERFALLS },
    { name: "Chaparai Waterfalls", category: WATERFALLS },
    { name: "Duduma Waterfalls", category: WATERFALLS },
    { name: "Rampa Waterfalls", category: WATERFALLS },
    { name: "Borra Caves", category: HERITAGE },
    { name: "Araku Coffee Museum", category: HIDDEN },
    { name: "Araku Tribal Museum", category: HIDDEN },
  ],
  "anakapalli": [
    { name: "Sankaram \u2014 Bojjannakonda Buddhist Caves", category: HERITAGE },
    { name: "Lingalakonda", category: HERITAGE },
    { name: "Panchadarla \u2014 Dharmalingeswara Temple", category: TEMPLES },
    { name: "Nookambika Temple", category: TEMPLES },
    { name: "Kondakarla Ava Lake & Bird Sanctuary", category: WILDLIFE },
    { name: "Pudimadaka Beach", category: BEACHES },
    { name: "Etikoppaka Lacquer Toys Village", category: HIDDEN },
    { name: "Alluri Sitarama Raju Samadhi", category: HERITAGE },
  ],
  "kakinada": [
    { name: "Annavaram \u2014 Satyanarayana Swamy", category: TEMPLES },
    { name: "Draksharamam \u2014 Bhimeswara Swamy", category: TEMPLES },
    { name: "Samarlakota \u2014 Kumararama", category: TEMPLES },
    { name: "Uppada Beach", category: BEACHES },
    { name: "Coringa Wildlife Sanctuary", category: WILDLIFE },
    { name: "Hope Island", category: HIDDEN },
  ],
  "konaseema": [
    { name: "Antarvedi \u2014 Lakshmi Narasimha Swamy", category: TEMPLES },
    { name: "Dindi Backwaters", category: WILDLIFE },
    { name: "Ainavilli \u2014 Siddhi Vinayaka Temple", category: TEMPLES },
    { name: "Vadapalli \u2014 Venkateswara Temple", category: TEMPLES },
    { name: "Kotipalli \u2014 Someswara Temple", category: TEMPLES },
  ],
  "east-godavari": [
    { name: "Papi Hills", category: HILLS },
    { name: "Dowleswaram Barrage", category: WILDLIFE },
    { name: "Pushkar Ghat, Rajahmundry", category: TEMPLES },
    { name: "Kadiyam Nurseries", category: HILLS },
  ],
  "west-godavari": [
    { name: "Palakollu \u2014 Ksheerarama", category: TEMPLES },
    { name: "Bhimavaram \u2014 Somarama", category: TEMPLES },
    { name: "Kolleru Lake", category: WILDLIFE },
    { name: "Penugonda \u2014 Vasavi Temple", category: TEMPLES },
    { name: "Perupalem Beach", category: BEACHES },
  ],
  "eluru": [
    { name: "Dwaraka Tirumala", category: TEMPLES },
    { name: "Guntupalli Buddhist Caves", category: HERITAGE },
    { name: "Polavaram Project Viewpoint", category: WILDLIFE },
  ],
  "krishna": [
    { name: "Manginapudi Beach", category: BEACHES },
    { name: "Krishna Wildlife Sanctuary", category: WILDLIFE },
    { name: "Ghantasala Buddhist Site", category: HERITAGE },
    { name: "Pedana Kalamkari Village", category: HIDDEN },
  ],
  "ntr": [
    { name: "Kanaka Durga Temple", category: TEMPLES },
    { name: "Prakasam Barrage", category: WILDLIFE },
    { name: "Bhavani Island", category: HIDDEN },
    { name: "Kondapalli Fort", category: HERITAGE },
    { name: "Kondapalli Toys Village", category: HIDDEN },
    { name: "Gandhi Hill, Vijayawada", category: HIDDEN },
  ],
  "guntur": [
    { name: "Mangalagiri \u2014 Lakshmi Narasimha Swamy", category: TEMPLES },
    { name: "Uppalapadu Bird Sanctuary", category: WILDLIFE },
    { name: "Undavalli Caves", category: HERITAGE },
    { name: "Bhattiprolu Buddhist Stupa", category: HERITAGE },
  ],
  "palnadu": [
    { name: "Amaravati \u2014 Amareswara Swamy", category: TEMPLES },
    { name: "Amaravati Buddhist Stupa", category: HERITAGE },
    { name: "Dhyana Buddha Statue, Amaravati", category: HERITAGE },
    { name: "Nagarjuna Sagar Dam", category: WILDLIFE },
    { name: "Nagarjunakonda", category: HERITAGE },
    { name: "Kotappakonda \u2014 Trikoteswara Swamy", category: TEMPLES },
    { name: "Ethipothala Falls", category: WATERFALLS },
    { name: "Kondaveedu Fort", category: HERITAGE },
    { name: "Guttikonda Caves", category: HERITAGE },
    { name: "Chejerla \u2014 Kapoteswara Temple", category: TEMPLES },
    { name: "Durgi Stone-Carving Village", category: HIDDEN },
  ],
  "bapatla": [
    { name: "Suryalanka Beach", category: BEACHES },
    { name: "Vodarevu Beach, Chirala", category: BEACHES },
  ],
  "prakasam": [
    { name: "Kothapatnam Beach", category: BEACHES },
    { name: "Chandavaram Buddhist Site", category: HERITAGE },
    { name: "Singarayakonda Temple", category: TEMPLES },
  ],
  "nellore": [
    { name: "Mypadu Beach", category: BEACHES },
    { name: "Udayagiri Fort", category: HERITAGE },
    { name: "Krishnapatnam Beach", category: BEACHES },
    { name: "Jonnawada \u2014 Kamakshi Temple", category: TEMPLES },
    { name: "Penchalakona Temple", category: TEMPLES },
    { name: "Somasila Dam", category: WILDLIFE },
  ],
  "tirupati": [
    { name: "Tirumala \u2014 Tirupati Balaji", category: TEMPLES },
    { name: "Srikalahasti Temple", category: TEMPLES },
    { name: "Govindaraja Swamy Temple, Tirupati", category: TEMPLES },
    { name: "Kapila Theertham", category: TEMPLES },
    { name: "Talakona Waterfalls", category: WATERFALLS },
    { name: "Tada Falls", category: WATERFALLS },
    { name: "Nagalapuram Falls", category: WATERFALLS },
    { name: "Seshachalam Hills", category: HILLS },
    { name: "Sri Venkateswara National Park", category: WILDLIFE },
    { name: "Sri Venkateswara Zoological Park", category: WILDLIFE },
    { name: "Pulicat Lake / Nelapattu Bird Sanctuary", category: WILDLIFE },
    { name: "Chandragiri Fort", category: HERITAGE },
  ],
  "chittoor": [
    { name: "Kanipakam \u2014 Vinayaka Temple", category: TEMPLES },
    { name: "Kaigal Waterfalls", category: WATERFALLS },
    { name: "Kailasakona Falls", category: WATERFALLS },
    { name: "Ardhagiri \u2014 Veeranjaneya Temple", category: TEMPLES },
    { name: "Kangundi Fort", category: HERITAGE },
  ],
  "annamayya": [
    { name: "Horsley Hills", category: HILLS },
    { name: "Nandalur \u2014 Soumyanatha Temple", category: TEMPLES },
  ],
  "ysr-kadapa": [
    { name: "Gandikota Fort", category: HERITAGE },
    { name: "Siddhavatam Fort", category: HERITAGE },
    { name: "Pushpagiri Temple Complex", category: TEMPLES },
    { name: "Ontimitta \u2014 Kodandarama Temple", category: TEMPLES },
    { name: "Gandi \u2014 Veeranjaneya Temple", category: TEMPLES },
    { name: "Ameen Peer Dargah, Kadapa", category: TEMPLES },
  ],
  "nandyal": [
    { name: "Srisailam \u2014 Mallikarjuna Jyotirlinga", category: TEMPLES },
    { name: "Ahobilam \u2014 Nava Narasimha", category: TEMPLES },
    { name: "Mahanandi Temple", category: TEMPLES },
    { name: "Yaganti Temple", category: TEMPLES },
    { name: "Sangameswaram Temple", category: TEMPLES },
    { name: "Belum Caves", category: HERITAGE },
    { name: "Banaganapalle Fort", category: HERITAGE },
    { name: "Nallamala Forest", category: HILLS },
    { name: "Srisailam Dam", category: WILDLIFE },
    { name: "Rollapadu Bird Sanctuary", category: WILDLIFE },
    { name: "Mallela Theertham", category: WATERFALLS },
  ],
  "kurnool": [
    { name: "Orvakal Rock Gardens", category: HIDDEN },
    { name: "Konda Reddy Fort", category: HERITAGE },
    { name: "Mantralayam \u2014 Raghavendra Swamy Mutt", category: TEMPLES },
  ],
  "anantapur": [
    { name: "Gooty Fort", category: HERITAGE },
    { name: "Penna Ahobilam", category: TEMPLES },
    { name: "Tadipatri \u2014 Bugga Ramalingeswara Temple", category: TEMPLES },
    { name: "Tadipatri \u2014 Chintala Venkataramana Temple", category: TEMPLES },
  ],
  "sri-sathya-sai": [
    { name: "Lepakshi \u2014 Veerabhadra Temple", category: TEMPLES },
    { name: "Penukonda Fort", category: HERITAGE },
    { name: "Puttaparthi \u2014 Prasanthi Nilayam", category: TEMPLES },
    { name: "Madakasira Fort", category: HERITAGE },
  ],
};

export const getDistrictPlaces = (districtId) =>
  ANDHRA_PRADESH_PLACES[districtId] || [];

export const getDistrictPlacesByCategory = (districtId) =>
  CATEGORIES.map((category) => ({
    category,
    places: getDistrictPlaces(districtId).filter(
      (place) => place.category === category
    ),
  })).filter((group) => group.places.length > 0);

export const ANDHRA_PRADESH_TOTAL_PLACES = Object.values(
  ANDHRA_PRADESH_PLACES
).reduce((total, places) => total + places.length, 0);

export const getRoutesForPlaces = (places, allRoutes) => { const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, ""); const names = (places || []).flatMap((p) => { const full = normalize(p.name); const head = normalize(p.name.split("—")[0]); return head && head !== full ? [full, head] : [full]; }); return (allRoutes || []).filter((route) => { const n = normalize(route.name); return names.some((name) => name && n.includes(name)); }); }; export default ANDHRA_PRADESH_PLACES;
