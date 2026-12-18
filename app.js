const express = require("express");
const app = express();

const style = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "Segoe UI", Arial, sans-serif;
    background: #f1f5f9;
    color: #1e293b;
    line-height: 1.6;
  }
  nav {
    background: #0f172a;
    padding: 16px 0;
    text-align: center;
  }
  nav a {
    color: #cbd5e1;
    text-decoration: none;
    margin: 0 18px;
    font-weight: 500;
    padding-bottom: 4px;
  }
  nav a:hover { color: #fff; border-bottom: 2px solid #3b82f6; }
  .container { max-width: 800px; margin: 40px auto; padding: 0 20px; }
  .hero {
    background: linear-gradient(135deg, #2563eb, #1e40af);
    color: #fff;
    text-align: center;
    padding: 60px 30px;
    border-radius: 16px;
    box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
  }
  .avatar {
    width: 100px; height: 100px;
    background: #fff; color: #2563eb;
    border-radius: 50%;
    font-size: 42px; font-weight: bold;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 20px;
  }
  .hero h1 { font-size: 2.4rem; margin-bottom: 6px; }
  .hero h3 { font-weight: 400; opacity: 0.9; margin-bottom: 24px; }
  .btn {
    display: inline-block;
    background: #fff; color: #2563eb;
    padding: 10px 26px;
    border-radius: 999px;
    text-decoration: none;
    font-weight: 600;
    transition: transform 0.2s;
  }
  .btn:hover { transform: translateY(-2px); }
  .card {
    background: #fff;
    padding: 30px;
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.07);
  }
  .card h1 {
    font-size: 1.8rem;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 3px solid #2563eb;
    display: inline-block;
  }
  .skills { display: flex; flex-wrap: wrap; gap: 12px; }
  .skill {
    background: #dbeafe; color: #1e40af;
    padding: 10px 22px;
    border-radius: 999px;
    font-weight: 600;
  }
  .item {
    border-left: 4px solid #2563eb;
    background: #f8fafc;
    padding: 14px 20px;
    margin-bottom: 14px;
    border-radius: 0 10px 10px 0;
  }
  .item span { color: #64748b; font-size: 0.9rem; }
  footer { text-align: center; color: #94a3b8; padding: 30px; font-size: 0.9rem; }
`;

function page(title, content) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <style>${style}</style>
    </head>
    <body>
      <nav>
        <a href="/">Home</a>
        <a href="/skills">Skills</a>
        <a href="/education">Education</a>
      </nav>
      <div class="container">${content}</div>
      <footer>© 2026 Abdulrahman Sakr</footer>
    </body>
    </html>
  `;
}

app.get("/", (req, res) => {
  res.send(
    page(
      "My CV",
      `
      <div class="hero">
        <div class="avatar">AS</div>
        <h1>Abdulrahman Sakr</h1>
        <h3>Frontend Developer</h3>
        <a class="btn" href="https://www.linkedin.com/in/abdulrahman-sakr/" target="_blank">LinkedIn</a>
      </div>
    `
    )
  );
});

app.get("/skills", (req, res) => {
  res.send(
    page(
      "Skills",
      `
      <div class="card">
        <h1>Skills</h1>
        <div class="skills">
          <div class="skill">HTML</div>
          <div class="skill">CSS</div>
          <div class="skill">JavaScript</div>
          <div class="skill">Node.js</div>
          <div class="skill">Express.js</div>
        </div>
      </div>
    `
    )
  );
});

app.get("/education", (req, res) => {
  res.send(
    page(
      "Education",
      `
      <div class="card">
        <h1>Education</h1>
        <div class="item">
          <strong>College</strong><br>
          MET University, Faculty of Computer Science
        </div>
        <div class="item">
          <strong>Academic Year</strong><br>
          2023 - 2027
        </div>
        <div class="item">
          <strong>Courses</strong><br>
          <span>Web Development, Data Structures, Databases</span>
        </div>
      </div>
    `
    )
  );
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});