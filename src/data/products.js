

// // // export const CATS=["Santa Claus Gifts","Christmas Decorations","Gift Hampers","Secret Santa Gifts","Plush Toys","Personalized Gifts","Christmas Accessories","Christmas Apparel"];
// // // export const CE=["🎅","🔮","🧺","🎲","🧸","🧦","🍬","🧥"];
// // // export const RAW=[["Santa Mug",0,499,"🎅"],["Santa Cookie Jar",0,899,"🍪"],["Santa Sack Set",0,1299,"🎁"],["Santa Beard Kit",0,349,"🧔"],["Santa Music Box",0,1599,"🎶"],
// // // ["Crystal Snow Globe",1,1199,"🔮"],["Christmas Tree 4ft",1,2499,"🎄"],["LED Fairy Lights",1,699,"✨"],["Door Wreath",1,999,"🌿"],["Star Tree Topper",1,449,"⭐"],
// // // ["Cocoa & Cookies Hamper",2,1799,"🍫"],["Plum Cake Hamper",2,2299,"🎂"],["Dry Fruit Hamper",2,1999,"🥜"],["Spa Relax Hamper",2,2699,"🛁"],
// // // ["Mystery Box",3,599,"🎲"],["Scented Candle Trio",3,749,"🕯️"],["Mini Desk Plant",3,399,"🪴"],["Notebook & Pen Set",3,449,"📓"],["Chocolate Bar Set",3,549,"🍬"],
// // // ["Cuddly Teddy Bear",4,899,"🧸"],["Reindeer Plush",4,799,"🦌"],["Snowman Plush",4,699,"⛄"],["Penguin Plush",4,749,"🐧"],
// // // ["Name Stocking",5,599,"🧦"],["Custom Ornament",5,449,"🔔"],["Photo Frame",5,799,"🖼️"],["Engraved Mug",5,549,"☕"],
// // // ["Candy Cane Set",6,299,"🍭"],["Santa Hat",6,349,"🎩"],["Gift Wrap Pack",6,399,"🎀"],["Festive Socks",6,299,"🧦"],["Jingle Bell Garland",6,499,"🔔"],
// // // ["Ugly Sweater",7,1499,"🧥"],["Elf Costume",7,1299,"🧝"],["Santa Suit",7,1899,"🎅"],["Reindeer Headband",7,399,"🦌"]];
// // // export const P=RAW.map(([n,c,s,e],i)=>{const d=[10,15,20,25,30,35][i%6];return{id:i+1,n,c,s,e,d,m:Math.round(s*100/(100-d)/10)*10,r:(4+(i*7%10)/10).toFixed(1),pop:i*37%100,nw:i>=30,img:`/images/products/${i+1}.svg`,bg:["#F6EBDD","#FFE3C2","#DCEBDD"][i%3]}});
// // // export const BOX=[{n:"Classic Box",p:299},{n:"Premium Box",p:599},{n:"Luxury Box",p:999}];
// // // export const WRAP={Red:"#B82013",Green:"#174D32",Gold:"#F5B75C",Snow:"#ffffff"};
// // // export const RIB={Gold:"#F5B75C",White:"#ffffff",Red:"#B82013",Green:"#174D32"};
// // // export const COUP={XMAS10:["10% off",s=>s*.1],SANTA20:["20% off orders above ₹2,000",s=>s>=2000?s*.2:0],FREESHIP:["Free delivery",()=>0]};
// // // export const FAQ=[["How long does delivery take?","3–6 days across India."],["Is checkout real?","No. This is a demo; no payments are processed."],["Which coupons work?","XMAS10, SANTA20 (above ₹2,000) and FREESHIP."],["Can I personalise gifts?","Yes — use Build Your Gift Box or our Personalized Gifts range."]];
// // export const CATS=["Santa Claus Gifts","Christmas Decorations","Gift Hampers","Secret Santa Gifts","Plush Toys","Personalized Gifts","Christmas Accessories","Christmas Apparel"];
// // export const CE=["🎅","🔮","🧺","🎲","🧸","🧦","🍬","🧥"];
// // export const RAW=[["Santa Mug",0,499,"🎅"],["Santa Cookie Jar",0,899,"🍪"],["Santa Sack Set",0,1299,"🎁"],["Santa Beard Kit",0,349,"🧔"],["Santa Music Box",0,1599,"🎶"],
// // ["Crystal Snow Globe",1,1199,"🔮"],["Christmas Tree 4ft",1,2499,"🎄"],["LED Fairy Lights",1,699,"✨"],["Door Wreath",1,999,"🌿"],["Star Tree Topper",1,449,"⭐"],
// // ["Cocoa & Cookies Hamper",2,1799,"🍫"],["Plum Cake Hamper",2,2299,"🎂"],["Dry Fruit Hamper",2,1999,"🥜"],["Spa Relax Hamper",2,2699,"🛁"],
// // ["Mystery Box",3,599,"🎲"],["Scented Candle Trio",3,749,"🕯️"],["Mini Desk Plant",3,399,"🪴"],["Notebook & Pen Set",3,449,"📓"],["Chocolate Bar Set",3,549,"🍬"],
// // ["Cuddly Teddy Bear",4,899,"🧸"],["Reindeer Plush",4,799,"🦌"],["Snowman Plush",4,699,"⛄"],["Penguin Plush",4,749,"🐧"],
// // ["Name Stocking",5,599,"🧦"],["Custom Ornament",5,449,"🔔"],["Photo Frame",5,799,"🖼️"],["Engraved Mug",5,549,"☕"],
// // ["Candy Cane Set",6,299,"🍭"],["Santa Hat",6,349,"🎩"],["Gift Wrap Pack",6,399,"🎀"],["Festive Socks",6,299,"🧦"],["Jingle Bell Garland",6,499,"🔔"],
// // ["Ugly Sweater",7,1499,"🧥"],["Elf Costume",7,1299,"🧝"],["Santa Suit",7,1899,"🎅"],["Reindeer Headband",7,399,"🦌"]];
// // export const P=RAW.map(([n,c,s,e],i)=>{const d=[10,15,20,25,30,35][i%6];return{id:i+1,n,c,s,e,d,m:Math.round(s*100/(100-d)/10)*10,r:(4+(i*7%10)/10).toFixed(1),pop:i*37%100,nw:i>=30,img:`/images/products/${i+1}.jpg`,bg:["#F6EBDD","#FFE3C2","#DCEBDD"][i%3]}});
// // export const BOX=[{n:"Classic Box",p:299},{n:"Premium Box",p:599},{n:"Luxury Box",p:999}];
// // export const WRAP={Red:"#B82013",Green:"#174D32",Gold:"#F5B75C",Snow:"#ffffff"};
// // export const RIB={Gold:"#F5B75C",White:"#ffffff",Red:"#B82013",Green:"#174D32"};
// // export const COUP={XMAS10:["10% off",s=>s*.1],SANTA20:["20% off orders above ₹2,000",s=>s>=2000?s*.2:0],FREESHIP:["Free delivery",()=>0]};
// // export const FAQ=[["How long does delivery take?","3–6 days across India."],["Is checkout real?","No. This is a demo; no payments are processed."],["Which coupons work?","XMAS10, SANTA20 (above ₹2,000) and FREESHIP."],["Can I personalise gifts?","Yes — use Build Your Gift Box or our Personalized Gifts range."]];



// export const CATS=["Santa Claus Gifts","Christmas Decorations","Gift Hampers","Secret Santa Gifts","Plush Toys","Personalized Gifts","Christmas Accessories","Christmas Apparel"];
// export const CE=["🎅","🔮","🧺","🎲","🧸","🧦","🍬","🧥"];
// export const RAW=[["Merry Christmas Surprise Gift Box",2,1899,"🎁"],["Santa Teddy Bear",4,999,"🧸"],["Santa Musical Snow Globe",1,1799,"🔮"],["Santa Ceramic Mug",0,599,"☕"],
// ["Festive Treats Hamper",2,3299,"🧺"],["Retro Santa Hoodie",7,1499,"🧥"],["Santa Plush Cushion",4,899,"🎅"],["Reindeer LED Neon Light",1,749,"🦌"],
// ["Santa Fluffy Socks Gift Box",6,699,"🧦"],["Santa Snow Globe Flask",3,549,"🥤"],["Pearl & Gold Jewellery Gift Set",6,1299,"💍"]];
// export const P=RAW.map(([n,c,s,e],i)=>{const d=[10,15,20,25,30,35][i%6];return{id:i+1,n,c,s,e,d,m:Math.round(s*100/(100-d)/10)*10,r:(4+(i*7%10)/10).toFixed(1),pop:i*37%100,nw:i>=7,img:`/images/products/${i+1}.jpg`,bg:["#F6EBDD","#FFE3C2","#DCEBDD"][i%3]}});
// export const BOX=[{n:"Classic Box",p:299},{n:"Premium Box",p:599},{n:"Luxury Box",p:999}];
// export const WRAP={Red:"#B82013",Green:"#174D32",Gold:"#F5B75C",Snow:"#ffffff"};
// export const RIB={Gold:"#F5B75C",White:"#ffffff",Red:"#B82013",Green:"#174D32"};
// export const COUP={XMAS10:["10% off",s=>s*.1],SANTA20:["20% off orders above ₹2,000",s=>s>=2000?s*.2:0],FREESHIP:["Free delivery",()=>0]};
// export const FAQ=[["How long does delivery take?","3–6 days across India."],["Is checkout real?","No. This is a demo; no payments are processed."],["Which coupons work?","XMAS10, SANTA20 (above ₹2,000) and FREESHIP."],["Can I personalise gifts?","Yes — use Build Your Gift Box or our Personalized Gifts range."]];
export const CATS=["Santa Claus Gifts","Christmas Decorations","Gift Hampers","Secret Santa Gifts","Plush Toys","Personalized Gifts","Christmas Accessories","Christmas Apparel"];
export const CE=["🎅","🔮","🧺","🎲","🧸","🧦","🍬","🧥"];
export const RAW=[["Merry Christmas Surprise Gift Box",2,399,"🎁"],["Santa Teddy Bear",4,349,"🧸"],["Santa Musical Snow Globe",1,379,"🔮"],["Santa Ceramic Mug",0,249,"☕"],
["Festive Treats Hamper",2,399,"🧺"],["Retro Santa Hoodie",7,399,"🧥"],["Santa Plush Cushion",4,299,"🎅"],["Reindeer LED Neon Light",1,229,"🦌"],
["Santa Fluffy Socks Gift Box",6,199,"🧦"],["Santa Snow Globe Flask",3,249,"🥤"],["Pearl & Gold Jewellery Gift Set",6,299,"💍"]];
export const P=RAW.map(([n,c,s,e],i)=>{const d=[10,15,20,25,30,35][i%6];return{id:i+1,n,c,s,e,d,m:Math.round(s*100/(100-d)/10)*10,r:(4+(i*7%10)/10).toFixed(1),pop:i*37%100,nw:i>=7,img:`/images/products/${i+1}.jpg`,bg:["#F6EBDD","#FFE3C2","#DCEBDD"][i%3]}});
export const BOX=[{n:"Classic Box",p:299},{n:"Premium Box",p:599},{n:"Luxury Box",p:999}];
export const WRAP={Red:"#B82013",Green:"#174D32",Gold:"#F5B75C",Snow:"#ffffff"};
export const RIB={Gold:"#F5B75C",White:"#ffffff",Red:"#B82013",Green:"#174D32"};
export const COUP={XMAS10:["10% off",s=>s*.1],SANTA20:["20% off orders above ₹999",s=>s>=999?s*.2:0],FREESHIP:["Free delivery",()=>0]};
export const FAQ=[["How long does delivery take?","3–6 days across India."],["Is checkout real?","No. This is a demo; no payments are processed."],["Which coupons work?","XMAS10, SANTA20 (above ₹999) and FREESHIP."],["Can I personalise gifts?","Yes — use Build Your Gift Box or our Personalized Gifts range."]];