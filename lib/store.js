const seed = {
properties:[{id:"P-1001",name:"Lakeview Residency",city:"Bhopal",type:"Hotel",rating:"4.4",status:"Active"},{id:"P-1002",name:"Palm Garden Suites",city:"Indore",type:"Resort",rating:"4.7",status:"Active"}],
rooms:[{id:"R-201",property:"Lakeview Residency",roomType:"Deluxe",capacity:2,rooms:12,status:"Available"},{id:"R-202",property:"Palm Garden Suites",roomType:"Suite",capacity:4,rooms:6,status:"Available"}],
availability:[{id:"A-301",property:"Lakeview Residency",date:"2026-12-20",roomType:"Deluxe",available:8,status:"Open"}],
rates:[{id:"RT-401",property:"Lakeview Residency",plan:"Standard Flexible",price:3200,currency:"INR",status:"Active"}],
holds:[{id:"H-501",property:"Lakeview Residency",guest:"Aarav Sharma",checkIn:"2026-12-20",checkOut:"2026-12-22",status:"Active"}],
reservations:[{id:"BK-6001",guest:"Aarav Sharma",property:"Lakeview Residency",checkIn:"2026-12-20",checkOut:"2026-12-22",amount:6400,status:"Confirmed"},{id:"BK-6002",guest:"Meera Patel",property:"Palm Garden Suites",checkIn:"2026-12-23",checkOut:"2026-12-25",amount:10800,status:"Pending"}],
guests:[{id:"G-701",name:"Aarav Sharma",email:"aarav@example.com",phone:"9000000001",bookings:2}],
payments:[{id:"PAY-801",booking:"BK-6001",guest:"Aarav Sharma",amount:6400,method:"Sandbox Card",status:"Paid"}],
cancellations:[{id:"CAN-901",booking:"BK-6003",reason:"Change of plans",date:"2026-12-14",status:"Processed"}],
refunds:[{id:"REF-1001",booking:"BK-6003",amount:2800,method:"Original Payment",status:"Pending"}],
itinerary:[{id:"IT-1101",guest:"Aarav Sharma",booking:"BK-6001",title:"Bhopal Weekend Stay",startDate:"2026-12-20",status:"Upcoming"}],
notifications:[{id:"N-1201",recipient:"Aarav Sharma",channel:"Email",message:"Your reservation is confirmed.",status:"Queued"}]
};
const g=globalThis;
if(!g.__tripSphereStore) g.__tripSphereStore=JSON.parse(JSON.stringify(seed));
export const store=g.__tripSphereStore;
export const moduleLabels={properties:"Properties",rooms:"Room Types",availability:"Availability",rates:"Rate Plans",holds:"Inventory Holds",reservations:"Reservations",guests:"Guests",payments:"Payments",cancellations:"Cancellations",refunds:"Refunds",itinerary:"Itinerary",notifications:"Notifications"};
export function createId(prefix="REC"){return prefix+"-"+Date.now().toString(36).toUpperCase();}
