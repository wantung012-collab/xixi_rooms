const { neon } = require("@netlify/neon");
exports.handler=async(e)=>{
 if(e.httpMethod!=="GET") return{statusCode:405,body:"Method Not Allowed"};
 const sql=neon();
 await sql(`CREATE TABLE IF NOT EXISTS backups(id int primary key,data jsonb,updated_at timestamptz default now());`);
 const rows=await sql(`SELECT data,updated_at FROM backups WHERE id=1;`);
 if(!rows.length) return{statusCode:200,body:JSON.stringify({bookings:[],updated_at:null})};
 const d=rows[0].data||{};
 return{statusCode:200,body:JSON.stringify({bookings:d.bookings||[],updated_at:rows[0].updated_at})};
};
