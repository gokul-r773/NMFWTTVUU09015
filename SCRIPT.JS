/* CSS Variables and Base Styles */
:root {
  --bg: #0f1724;
  --card: #0b1220;
  --muted: #9aa4b2;
  --accent: #06b6d4;
  --glass: rgba(255, 255, 255, 0.04);
  --radius: 14px;
  --maxw: 980px;
  --gap: 18px;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}

/* Reset and Base Styles */
* {
  box-sizing: border-box;
}

html,
body {
  height: 100%;
  margin: 0;
  background: linear-gradient(180deg, #071021 0%, #0b1320 100%);
  color: #e6eef6;
}

.wrap {
  max-width: var(--maxw);
  margin: 28px auto;
  padding: 26px;
}

/* Header Styles */
header {
  display: flex;
  gap: 18px;
  align-items: center;
}

.avatar {
  width: 96px;
  height: 96px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--accent), #7c3aed);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 28px;
  color: #012;
}

.title-block h1 {
  margin: 0;
  font-size: 20px;
}

.title-block p {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 13px;
}

/* Navigation Styles */
nav {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

.btn {
  background: var(--glass);
  border: 1px solid rgba(255, 255, 255, 0.04);
  padding: 8px 12px;
  border-radius: 10px;
  color: var(--muted);
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s ease;
}

.btn:hover {
  color: var(--accent);
  transform: translateY(-2px);
}

/* Main Layout */
main {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  margin-top: 22px;
}

/* Card Styles */
.card {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01));
  padding: 18px;
  border-radius: var(--radius);
  border: 1px solid rgba(255, 255, 255, 0.03);
}

/* Two Column Layout */
.two-cols {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 18px;
}

.contact-small {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* Typography Utilities */
.muted {
  color: var(--muted);
  font-size: 13px;
}

.meta {
  color: var(--muted);
  font-size: 13px;
}

h2 {
  margin: 0 0 8px 0;
}

ul {
  margin: 8px 0 0 16px;
}

/* Skills Section */
.skills {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skill {
  display: flex;
  flex-direction: column;
}

.skill .bar {
  height: 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 999px;
  overflow: hidden;
  margin-top: 4px;
}

.skill .bar > i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #7c3aed);
  width: 0%;
  transition: width 1.5s ease-out;
}

/* Project Styles */
.project {
  padding: 12px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.015), transparent);
  border: 1px solid rgba(255, 255, 255, 0.02);
}

/* Footer */
footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 18px;
  color: var(--muted);
  font-size: 13px;
}

/* Tags and CTA */
.tag {
  display: inline-block;
  padding: 6px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.02);
  font-size: 12px;
  color: var(--muted);
}

.cta {
  display: inline-block;
  padding: 10px 14px;
  border-radius: 12px;
  background: linear-gradient(90deg, var(--accent), #7c3aed);
  color: #042;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(6, 182, 212, 0.3);
}

/* Modal Styles */
.modal {
  position: fixed;
  inset: 0;
  display: none;
  align-items: center;
  justify-content: center;
  background: rgba(2, 6, 23, 0.6);
  backdrop-filter: blur(4px);
  z-index: 1000;
}

.modal.open {
  display: flex;
}

.modal .box {
  width: min(560px, 92%);
  background: linear-gradient(180deg, #071422, #0b1220);
  padding: 18px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.03);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lang-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* Responsive Design */
@media (max-width: 900px) {
  .two-cols {
    grid-template-columns: 1fr;
  }
  
  header {
    flex-direction: row;
  }
  
  .avatar {
    width: 80px;
    height: 80px;
    font-size: 24px;
  }
  
  .wrap {
    padding: 16px;
    margin: 16px auto;
  }
  
  nav {
    flex-wrap: wrap;
  }
}

@media (max-width: 600px) {
  .title-block h1 {
    font-size: 18px;
  }
  
  .avatar {
    width: 64px;
    height: 64px;
    font-size: 20px;
  }
  
  header {
    flex-direction: column;
    text-align: center;
  }
  
  footer {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
  
  .lang-list {
    justify-content: center;
  }
}