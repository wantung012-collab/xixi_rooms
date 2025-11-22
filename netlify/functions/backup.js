const { neon } = require("@netlify/neon");
exports.handler=async(e)=>{
 if(e.httpMethod!=="POST") return{statusCode:405,body:"Method Not Allowed"};
 const sql=neon();
 let body={};
 try{ body=JSON.parse(e.body||"{}"); }catch{}
 const bookings=body.bookings||[];
 await sql(`CREATE TABLE IF NOT EXISTS backups(id int primary key,data jsonb,updated_at timestamptz default now());`);
 await sql(`INSERT INTO backups(id,data)VALUES(1,$1)
            ON CONFLICT(id)DO UPDATE SET data=EXCLUDED.data,updated_at=NOW();`,
            [JSON.stringify({bookings})]);
 return{statusCode:200,body:JSON.stringify({ok:true})};
};
