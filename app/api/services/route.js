import { NextResponse } from 'next/server';

export async function GET() {
  // Utilizing public endpoints principles for data.gov.in
  // We mock a stable structure here to ensure the UI remains resilient
  // in case of rate limits on the public unstructured endpoints.
  
  const services = [
    { name: "Aadhaar Services", department: "UIDAI", link: "https://uidai.gov.in/" },
    { name: "DigiLocker", department: "MeitY", link: "https://www.digilocker.gov.in/" },
    { name: "Voter Portal", department: "Election Commission", link: "https://voters.eci.gov.in/" },
    { name: "EPFO e-SEWA", department: "Min. of Labour & Employment", link: "https://unifiedportal-mem.epfindia.gov.in/" },
    { name: "Income Tax e-Filing", department: "Income Tax Dept", link: "https://www.incometax.gov.in/" },
    { name: "Parivahan Sewa", department: "Min. of Road Transport", link: "https://parivahan.gov.in/" },
  ];

  return NextResponse.json({ services });
}
