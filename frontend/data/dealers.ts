export interface Dealer {
  id: string;
  name: string;
  type: 'Head office' | 'Dealer' | 'Service centre';
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone?: string;
  email?: string;
  hours?: string;
}

export const dealers: Dealer[] = [
  // Uttar Pradesh
  {
    id: 'meerut-hq',
    name: 'Panther Electric Vehicles (HQ & Plant)',
    type: 'Head office',
    address: '164, Mohkampur (Phase I, Industrial Area), Near Amar Ujala',
    city: 'Meerut',
    state: 'Uttar Pradesh',
    pincode: '250002',
    phone: '+91 7599117599',
    email: 'sales@pantherev.com',
  },
  {
    id: 'kanpur-plant',
    name: 'UP Panther EV India (Plant)',
    type: 'Service centre',
    address: 'House No. 1144, W-2, Vasant Vihar, Kanpur Nagar',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    pincode: '208021',
    phone: '+91 9987255888',
  },
  {
    id: 'kanpur-showroom',
    name: 'UP Panther EV India (Showroom)',
    type: 'Dealer',
    address: 'Dhari Purva / Kidwai Nagar',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    pincode: '208011',
    phone: '+91 9987255888',
  },
  {
    id: 'lucknow-office',
    name: 'UP Panther EV (Corporate Office)',
    type: 'Service centre',
    address: 'Office No. 20, House No. 566/69, J.P Nagar, Alambagh',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    pincode: '226005',
  },
  {
    id: 'gorakhpur-rkak',
    name: 'MS RKAK Automobile',
    type: 'Dealer',
    address: 'Authorized Panther E-Rickshaw Supplier & Service',
    city: 'Gorakhpur',
    state: 'Uttar Pradesh',
    pincode: '273001',
  },

  // Delhi NCR & Haryana
  {
    id: 'delhi-karol-bagh',
    name: 'Pantheron Future Mobility (Delhi)',
    type: 'Dealer',
    address: '12/45, Arya Samaj Road, Karol Bagh',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110005',
  },
  {
    id: 'delhi-galaxy-ev',
    name: 'Galaxy EV Motors',
    type: 'Service centre',
    address: 'Panther E-Rickshaw Sales & Service Hub',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '110001',
  },
  {
    id: 'delhi-shri-ram',
    name: 'Shri Ram Enterprises',
    type: 'Dealer',
    address: 'Panther Electric Rickshaw Dealer & Service',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '110001',
  },
  {
    id: 'gurugram-hub',
    name: 'Pantheron Future Mobility (Corporate Hub)',
    type: 'Service centre',
    address: 'Plot No. 42, Palam Road, Udyog Vihar, Sector 18',
    city: 'Gurugram',
    state: 'Haryana',
    pincode: '122015',
    phone: '+91 9016204897',
  },
  {
    id: 'karnal-ebikes',
    name: 'Panther E-Bikes (Karnal)',
    type: 'Dealer',
    address: 'C-30, Ghanta Ghar Chowk, Old GT Road, Sadar Bazar',
    city: 'Karnal',
    state: 'Haryana',
    pincode: '132001',
  },

  // Punjab
  {
    id: 'ludhiana-pm-motors',
    name: 'P.M. Motors',
    type: 'Dealer',
    address: 'Panther Super Deluxe E-Rickshaw Distributor & Service',
    city: 'Ludhiana',
    state: 'Punjab',
    pincode: '141001',
  },

  // Bihar
  {
    id: 'patna-panthera',
    name: 'Panthera Electric Mobility',
    type: 'Service centre',
    address: 'Near Nahar Rd, Arfabad Colony, New Azimabad Colony',
    city: 'Patna',
    state: 'Bihar',
    pincode: '800006',
  },
  {
    id: 'gaya-maa-mathurasani',
    name: 'Maa Mathurasani Enterprises',
    type: 'Dealer',
    address: 'Panther Passenger & Cargo E-Rickshaw Dealer',
    city: 'Gaya',
    state: 'Bihar',
    pincode: '823001',
  },
  {
    id: 'khagaria-vaishnavi',
    name: 'Vaishnavi Trading Company',
    type: 'Dealer',
    address: 'Panther Passenger & Cargo E-Rickshaw Dealer',
    city: 'Khagaria',
    state: 'Bihar',
    pincode: '851204',
  },

  // Madhya Pradesh & Chhattisgarh
  {
    id: 'gwalior-lakshya',
    name: 'Lakshya Auto Sales Corporation',
    type: 'Dealer',
    address: 'Panther E-Rickshaw Sales & Service',
    city: 'Gwalior',
    state: 'Madhya Pradesh',
    pincode: '474001',
  },
  {
    id: 'rewa-shreshth',
    name: 'Shreshth E Vehicle Shop',
    type: 'Dealer',
    address: 'Panther E-Rickshaw Sales & Service',
    city: 'Rewa',
    state: 'Madhya Pradesh',
    pincode: '486001',
  },
  {
    id: 'jabalpur-unit',
    name: 'UP Panther EV India (Jabalpur Unit)',
    type: 'Service centre',
    address: 'Panther EV Assembly & Service Unit',
    city: 'Jabalpur',
    state: 'Madhya Pradesh',
    pincode: '482001',
  },
  {
    id: 'raipur-unit',
    name: 'UP Panther EV India (Raipur Unit)',
    type: 'Service centre',
    address: 'Manufacturing & Assembly Hub',
    city: 'Raipur',
    state: 'Chhattisgarh',
    pincode: '492001',
  },

  // Maharashtra
  {
    id: 'mumbai-andheri',
    name: 'Pantheron Future Mobility (Mumbai)',
    type: 'Service centre',
    address: 'Plot No. 45, MIDC Central Road, Andheri East',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400093',
  },
  {
    id: 'pune-wakad',
    name: 'Pantheron Future Mobility (Pune)',
    type: 'Service centre',
    address: 'Survey No. 123, Mumbai-Bangalore Highway, Wakad',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411057',
  },
  {
    id: 'palghar-pr-auto',
    name: 'P R Auto',
    type: 'Dealer',
    address: 'Panther E-Rickshaw Dealer & Service',
    city: 'Palghar',
    state: 'Maharashtra',
    pincode: '401404',
  },
  {
    id: 'nagpur-hub',
    name: 'UP Panther EV India (Nagpur Hub)',
    type: 'Service centre',
    address: 'Manufacturing & Assembly Hub',
    city: 'Nagpur',
    state: 'Maharashtra',
    pincode: '440001',
  },
  {
    id: 'baramati-hub',
    name: 'UP Panther EV India (Baramati Hub)',
    type: 'Service centre',
    address: 'Manufacturing & Assembly Hub',
    city: 'Baramati',
    state: 'Maharashtra',
    pincode: '413102',
  },
  {
    id: 'amravati-hub',
    name: 'UP Panther EV India (Amravati Hub)',
    type: 'Service centre',
    address: 'Manufacturing & Assembly Hub',
    city: 'Amravati',
    state: 'Maharashtra',
    pincode: '444601',
  },

  // Rajasthan
  {
    id: 'jaipur-rajdhani',
    name: 'New Rajdhani Motors',
    type: 'Dealer',
    address: 'Panther Passenger & Cargo E-Rickshaw Supplier',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302001',
  },

  // Telangana, Karnataka & Tamil Nadu
  {
    id: 'hyderabad-banjara',
    name: 'Pantheron Future Mobility (Hyderabad)',
    type: 'Service centre',
    address: 'Road No. 10, Banjara Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500034',
  },
  {
    id: 'bengaluru-koramangala',
    name: 'Pantheron Future Mobility (Bengaluru)',
    type: 'Dealer',
    address: 'No. 89, 17th Main, 6th Block, Koramangala',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560095',
  },
  {
    id: 'chennai-anna-nagar',
    name: 'Pantheron Future Mobility (Chennai)',
    type: 'Dealer',
    address: 'Plot No. 78, 2nd Avenue, Anna Nagar East',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600102',
  },
];

export const mapsUrl = (d: Dealer) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${d.name}, ${d.address}, ${d.city}, ${d.state} ${d.pincode}`)}`;
