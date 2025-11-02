export interface Beneficiary {
  id: string;
  name: string;
  fatherName: string;
  age: number;
  gender: string;
  category: string;
  aadhar: string;
  mobile: string;
  email?: string;
  address: string;
  village: string;
  taluk: string;
  district: string;
  state: string;
  claimNumber: string;
  claimType: string;
  claimDate: string;
  approvalDate?: string;
  status: 'Claimed' | 'Under Verification' | 'Verified' | 'Granted' | 'Rejected' | 'Pending Documents';
  plotId: string;
  surveyNumber: string;
  areaHectares: number;
  latitude: number;
  longitude: number;
  rights: {
    habitation: boolean;
    cultivation: boolean;
    grazing: boolean;
    mfp: boolean;
    fishing: boolean;
  };
}

export const sampleBeneficiaries: Beneficiary[] = [
  {
    id: "BEN001",
    name: "Ramesh Kumar",
    fatherName: "Suresh Kumar",
    age: 45,
    gender: "Male",
    category: "PVTG",
    aadhar: "XXXX-XXXX-3421",
    mobile: "+91-9876543210",
    email: "ramesh@example.com",
    address: "H.No. 12, Forest Colony",
    village: "Kalyanpur",
    taluk: "Hoshangabad",
    district: "Hoshangabad",
    state: "Madhya Pradesh",
    claimNumber: "FRA/MP/2023/001",
    claimType: "Individual",
    claimDate: "2023-01-15",
    approvalDate: "2023-06-20",
    status: "Granted",
    plotId: "PLOT001",
    surveyNumber: "45/2A",
    areaHectares: 2.5,
    latitude: 22.7596,
    longitude: 77.7285,
    rights: {
      habitation: true,
      cultivation: true,
      grazing: true,
      mfp: true,
      fishing: false
    }
  },
  {
    id: "BEN002",
    name: "Sarita Devi",
    fatherName: "Ram Singh",
    age: 38,
    gender: "Female",
    category: "Traditional Forest Dweller",
    aadhar: "XXXX-XXXX-7865",
    mobile: "+91-9876543211",
    address: "Village Road, Near Temple",
    village: "Piparia",
    taluk: "Hoshangabad",
    district: "Hoshangabad",
    state: "Madhya Pradesh",
    claimNumber: "FRA/MP/2023/002",
    claimType: "Individual",
    claimDate: "2023-02-10",
    status: "Verified",
    plotId: "PLOT002",
    surveyNumber: "46/1B",
    areaHectares: 1.8,
    latitude: 22.7650,
    longitude: 77.7350,
    rights: {
      habitation: true,
      cultivation: true,
      grazing: false,
      mfp: true,
      fishing: false
    }
  },
  {
    id: "BEN003",
    name: "Arjun Patel",
    fatherName: "Mohan Patel",
    age: 52,
    gender: "Male",
    category: "Traditional Forest Dweller",
    aadhar: "XXXX-XXXX-5432",
    mobile: "+91-9876543212",
    address: "Main Road, Patel Mohalla",
    village: "Kesla",
    taluk: "Hoshangabad",
    district: "Hoshangabad",
    state: "Madhya Pradesh",
    claimNumber: "FRA/MP/2023/003",
    claimType: "Individual",
    claimDate: "2023-03-05",
    approvalDate: "2023-08-15",
    status: "Granted",
    plotId: "PLOT003",
    surveyNumber: "47/3C",
    areaHectares: 3.2,
    latitude: 22.7520,
    longitude: 77.7400,
    rights: {
      habitation: true,
      cultivation: true,
      grazing: true,
      mfp: true,
      fishing: true
    }
  },
  {
    id: "BEN004",
    name: "Lakshmi Bai",
    fatherName: "Krishna Rao",
    age: 42,
    gender: "Female",
    category: "PVTG",
    aadhar: "XXXX-XXXX-9876",
    mobile: "+91-9876543213",
    address: "Forest Settlement Area",
    village: "Kalyanpur",
    taluk: "Hoshangabad",
    district: "Hoshangabad",
    state: "Madhya Pradesh",
    claimNumber: "FRA/MP/2023/004",
    claimType: "Individual",
    claimDate: "2023-01-20",
    status: "Under Verification",
    plotId: "PLOT004",
    surveyNumber: "45/4D",
    areaHectares: 2.0,
    latitude: 22.7580,
    longitude: 77.7300,
    rights: {
      habitation: true,
      cultivation: true,
      grazing: true,
      mfp: true,
      fishing: false
    }
  },
  {
    id: "BEN005",
    name: "Vikram Singh",
    fatherName: "Rajendra Singh",
    age: 48,
    gender: "Male",
    category: "Traditional Forest Dweller",
    aadhar: "XXXX-XXXX-2468",
    mobile: "+91-9876543214",
    address: "Near Primary School",
    village: "Piparia",
    taluk: "Hoshangabad",
    district: "Hoshangabad",
    state: "Madhya Pradesh",
    claimNumber: "FRA/MP/2023/005",
    claimType: "Community",
    claimDate: "2023-04-12",
    status: "Pending Documents",
    plotId: "PLOT005",
    surveyNumber: "46/2E",
    areaHectares: 4.5,
    latitude: 22.7630,
    longitude: 77.7380,
    rights: {
      habitation: false,
      cultivation: true,
      grazing: true,
      mfp: true,
      fishing: false
    }
  }
];
