import {store} from "../../../lib/store";
export async function GET(){
 const reservations=store.reservations||[], payments=store.payments||[];
 return Response.json({data:{properties:store.properties.length,reservations:reservations.length,confirmed:reservations.filter(x=>x.status==="Confirmed").length,revenue:payments.filter(x=>x.status==="Paid").reduce((s,x)=>s+Number(x.amount||0),0),recent:reservations.slice(0,5)}});
}
