// All India state filter data for All India Ride Planner.
// Karnataka is live (Bangalore, 50 routes). Andhra Pradesh is being added
// (26 districts, 175 places). Every other state / UT is coming soon.

export const ANDHRA_PRADESH_DISTRICTS = [
  { name: "Srikakulam", places: 7 },
  { name: "Parvathipuram Manyam", places: 14 },
  { name: "Vizianagaram", places: 4 },
  { name: "Visakhapatnam", places: 20 },
  { name: "Alluri Sitharama Raju", places: 16 },
  { name: "Anakapalli", places: 8 },
  { name: "Kakinada", places: 6 },
  { name: "Konaseema", places: 5 },
  { name: "East Godavari", places: 4 },
  { name: "West Godavari", places: 5 },
  { name: "Eluru", places: 3 },
  { name: "Krishna", places: 4 },
  { name: "NTR", places: 6 },
  { name: "Guntur", places: 4 },
  { name: "Palnadu", places: 11 },
  { name: "Bapatla", places: 2 },
  { name: "Prakasam", places: 3 },
  { name: "Nellore", places: 6 },
  { name: "Tirupati", places: 12 },
  { name: "Chittoor", places: 5 },
  { name: "Annamayya", places: 2 },
  { name: "YSR Kadapa", places: 6 },
  { name: "Nandyal", places: 11 },
  { name: "Kurnool", places: 3 },
  { name: "Anantapur", places: 4 },
  { name: "Sri Sathya Sai", places: 4 },
];

export const ANDHRA_PRADESH_TOTAL_PLACES = ANDHRA_PRADESH_DISTRICTS.reduce(
  (total, district) => total + district.places,
  0
);

const comingSoon = (id, name) => ({ id, name, status: "coming-soon" });

export const STATES = [
  {
    id: "andhra-pradesh",
    name: "Andhra Pradesh",
    status: "adding",
    districts: ANDHRA_PRADESH_DISTRICTS,
    totalPlaces: ANDHRA_PRADESH_TOTAL_PLACES,
  },
  comingSoon("arunachal-pradesh", "Arunachal Pradesh"),
  comingSoon("assam", "Assam"),
  comingSoon("bihar", "Bihar"),
  comingSoon("chhattisgarh", "Chhattisgarh"),
  comingSoon("goa", "Goa"),
  comingSoon("gujarat", "Gujarat"),
  comingSoon("haryana", "Haryana"),
  comingSoon("himachal-pradesh", "Himachal Pradesh"),
  comingSoon("jharkhand", "Jharkhand"),
  {
    id: "karnataka",
    name: "Karnataka",
    status: "live",
    cities: [{ name: "Bangalore", routes: 50, link: "/routes" }],
  },
  comingSoon("kerala", "Kerala"),
  comingSoon("madhya-pradesh", "Madhya Pradesh"),
  comingSoon("maharashtra", "Maharashtra"),
  comingSoon("manipur", "Manipur"),
  comingSoon("meghalaya", "Meghalaya"),
  comingSoon("mizoram", "Mizoram"),
  comingSoon("nagaland", "Nagaland"),
  comingSoon("odisha", "Odisha"),
  comingSoon("punjab", "Punjab"),
  comingSoon("rajasthan", "Rajasthan"),
  comingSoon("sikkim", "Sikkim"),
  comingSoon("tamil-nadu", "Tamil Nadu"),
  comingSoon("telangana", "Telangana"),
  comingSoon("tripura", "Tripura"),
  comingSoon("uttar-pradesh", "Uttar Pradesh"),
  comingSoon("uttarakhand", "Uttarakhand"),
  comingSoon("west-bengal", "West Bengal"),
  comingSoon("andaman-and-nicobar-islands", "Andaman and Nicobar Islands"),
  comingSoon("chandigarh", "Chandigarh"),
  comingSoon(
    "dadra-and-nagar-haveli-and-daman-and-diu",
    "Dadra and Nagar Haveli and Daman and Diu"
  ),
  comingSoon("delhi", "Delhi"),
  comingSoon("jammu-and-kashmir", "Jammu and Kashmir"),
  comingSoon("ladakh", "Ladakh"),
  comingSoon("lakshadweep", "Lakshadweep"),
  comingSoon("puducherry", "Puducherry"),
];

export const getStateById = (stateId) =>
  STATES.find((state) => state.id === stateId);

export const getStateStatusLabel = (status) =>
  status === "live"
    ? "Live"
    : status === "adding"
      ? "Adding routes"
      : "Coming soon";

export default STATES;
