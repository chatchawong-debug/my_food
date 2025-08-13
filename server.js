// เรียกใช้งาน Express framework
const express = require("express");
const app = express(); // สร้าง object ส าหรับจัดการเว็บแอป
const PORT = 3000; // ก าหนด port ที่เซิร์ฟเวอร์จะรัน
// -------------------------
// Route Home (/)
// -------------------------

app.get("/", (req, res) => {
  // เมื่อผู้ใช้เปิด http://localhost:3000/
  res.send(`
    <br>
    <center> <h1>🍲 รวม! เมนูอาหารไทยยอดนิยมจากชาวโลก 🍲</h1> </center>
    <br>
    <center> <p>wellcome to myweb!</p> </center>
    <br>
    <br>
    <br>
    <center><a href="/menu"> ดูเมนูอาหาร </a> | <a href="/about"> เกี่ยวกับ </a> | <a href="/version">ผู้พัฒนา</a></center>
  `);
});

app.get("/about", (req, res) => {
  res.send(`
    <br>
    <center><h2>🥞 เกี่ยวกับอาหารไทย 🥞</h2></center>
    <center><p>อาหารไทยมีรสชาติกลมกล่อม ครบ 5 รส: หวาน เค็ม เปรี้ยว เผ็ด ขม</p></center>
    <br>
    <br>
    <br>
    <center><a href="/"><-- back</a></center>
`);
});

// Route Menu
app.get('/menu', (req, res) => {
const foods = ['ผัดไทย', 'ต้มยำกุ้ง', 'แกงเขียวหวาน'];
res.send(`
    <br>
    <h2>🥞 เมนูอาหารไทย 🥞</h2><ul>${foods.map(f => `<li>${f}</li>`).join('')}</ul>
    <br>
    <br>
    <br>
    <center><a href="/"><-- back</a></center>
`);
});

//Dev
app.get("/version", (req, res) => {
  res.send(`
    <br>
    <center><h2>❕About at version myweb ❕</h2></center>
    <br>
    <h5>จัดทำโดย</h5>
    <p>Dev : PUTITA </p>
    <p>Dev_ID : 6711444004 </p>
    <p>Version : 2 </p>
    <br>
    <br>
    <br>
    <center><a href="/"><-- back</a></center>
`);
});


// -------------------------
// เริ่มต้นเซิร์ฟเวอร์
// -------------------------
app.listen(PORT, () => {
  // เมื่อเซิร์ฟเวอร์ทำงานสำเร็จ จะแสดงข้อความใน Terminal
  console.log(`Server running at http://localhost:${PORT}`);
});
