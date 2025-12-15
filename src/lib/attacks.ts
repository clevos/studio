export type SharkAttack = {
  id: string;
  location: string;
  state: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  date: string;
  details: string;
};

export const attacks: SharkAttack[] = [
  {
    id: 'nsb-1',
    location: 'New Smyrna Beach',
    state: 'Florida',
    coordinates: { lat: 29.0258, lng: -80.9270 },
    date: '2023-08-15',
    details: 'A surfer sustained minor injuries to their foot from a juvenile blacktip shark. The incident occurred in waist-deep water near the inlet.',
  },
  {
    id: 'maui-1',
    location: 'Kihei',
    state: 'Hawaii',
    coordinates: { lat: 20.7885, lng: -156.4473 },
    date: '2023-07-22',
    details: 'A snorkeler was bitten on the arm by a tiger shark approximately 100 yards from shore. The individual was treated and released from the hospital.',
  },
  {
    id: 'obx-1',
    location: 'Outer Banks',
    state: 'North Carolina',
    coordinates: { lat: 35.5627, lng: -75.4658 },
    date: '2023-09-02',
    details: 'A swimmer reported a bite on their leg while swimming in the evening. The species was unconfirmed but suspected to be a bull shark.',
  },
  {
    id: 'sc-1',
    location: 'Myrtle Beach',
    state: 'South Carolina',
    coordinates: { lat: 33.6891, lng: -78.8867 },
    date: '2023-06-30',
    details: 'A tourist received several puncture wounds on their hand while wading in shallow water. The encounter was brief and the shark was not sighted clearly.',
  },
  {
    id: 'ca-1',
    location: 'La Jolla',
    state: 'California',
    coordinates: { lat: 32.8473, lng: -117.2741 },
    date: '2023-10-05',
    details: 'A long-distance swimmer was bumped by a great white shark near La Jolla Cove. No injuries were reported, but the encounter was confirmed by drone footage.',
  },
  {
    id: 'tx-1',
    location: 'Galveston',
    state: 'Texas',
    coordinates: { lat: 29.3013, lng: -94.7977 },
    date: '2023-08-19',
    details: 'A fisherman on a pier had an encounter with a bull shark that attempted to take his catch. No human injuries occurred.',
  },
  {
    id: 'ma-1',
    location: 'Cape Cod',
    state: 'Massachusetts',
    coordinates: { lat: 41.8236, lng: -69.9863 },
    date: '2023-09-18',
    details: 'A great white shark was sighted near a popular beach, leading to a temporary closure. No attack occurred, but it highlights the seasonal presence of sharks.',
  },
];
