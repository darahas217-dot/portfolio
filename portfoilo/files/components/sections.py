from datetime import date
from data.portfolio_content import *

def a(text, url, cls=""):
    ext = ' target="_blank" rel="noopener noreferrer"' if url.startswith("http") else ""
    return f'<a class="{cls}" href="{url}"{ext}>{text}</a>'

def top():
    links = "".join(a(n, "#" + i) for n, i in [("About","about"),("Education","education"),("Skills","skills"),("Projects","projects"),("Currently Exploring","exploring"),("Contact","contact")])
    return f'''<nav aria-label="Main"><b>{NAME}</b><div>{links}</div></nav>
<header><div><p class="label">MECHANICAL ENGINEERING UNDERGRADUATE · IIT GUWAHATI</p><h1><span style="animation-delay:0.00s">Engineering</span> <span style="animation-delay:0.14s">ideas</span> <span style="animation-delay:0.28s">into</span> <span style="animation-delay:0.42s">reality.</span></h1>
<p class="lead">I'm {NAME}, an engineering student exploring <span class="kw">AI</span>, <span class="kw">machine learning</span>, and <span class="kw">software development</span> through hands-on projects.</p>
<p>{a("Explore My Projects","#projects","btn solid")}{a("Get In Touch","#contact","btn")}{a("GitHub",GITHUB,"quiet")}</p>
<p class="status">Currently learning &amp; building</p></div>
<figure><canvas id="mech" role="img" aria-label="Rotatable 3D four-bar linkage tracing a curve"></canvas><figcaption id="mech-read"></figcaption></figure></header>'''

def section(i, title, body):
    return f'<section id="{i}"><h2>{title}</h2><div>{body}</div></section>'

def about_education_skills():
    groups = "".join(f"<h3>{g}</h3><dl>" + "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in d.items()) + "</dl>" for g, d in SKILLS.items())
    return (section("about", "About", "".join(f'<p class="lead">{p}</p>' for p in ABOUT))
        + section("education", "Education", "<h3>Indian Institute of Technology Guwahati</h3><p>Mechanical Engineering<br>Undergraduate Student<br>Expected Graduation: 2030</p>")
        + section("skills", "Skills", groups)
        + section("network", "A forward pass", '<canvas id="net" role="img" aria-label="Neural network with signals moving between layers"></canvas><p><small>Click an input node on the left to switch it. Each node computes a = σ(Wx + b). The weights are made up, not trained.</small></p>'))

def visual(kind):
    if kind == "scores":
        rows = "".join(f'<p>{n}: {v:.2f}<i style="width:{v*100:.0f}%"></i></p>' for n, v in [("Linear regression",.74),("Random forest",.88),("Tuned forest",.84)])
        return f'<div class="viz"><small>Test R² from the notebook</small>{rows}</div>'
    cols = "Age,Sex,Chest pain,Resting BP,Cholesterol,Fasting sugar,Resting ECG,Max HR,Angina,Oldpeak,ST slope".split(",")
    return '<div class="viz"><small>What the form asks for</small>' + "".join(f"<span>{c}</span>" for c in cols) + "</div>"

def projects():
    out = ""
    for p in PROJECTS:
        facts = "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in p["facts"].items())
        btns = "".join(a(n, u, "btn") for n, u in p["links"].items())
        out += f'<article>{visual(p["kind"])}<div><h3>{p["title"]}</h3><p>{p["what"]}</p><dl>{facts}</dl><p class="tags">{p["tags"]}</p>{btns}</div></article>'
    return f'<section id="projects" class="wide"><h2>Projects</h2>{out}</section>'

def closing():
    ex = "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in EXPLORING.items())
    return (section("exploring", "Currently Exploring", f'<dl>{ex}</dl><h3>Gradient descent, live</h3><canvas id="loss" role="img" aria-label="3D loss surface with a point descending it. Click to restart."></canvas><p><small id="loss-read"></small></p>')
        + f'''<section id="contact" class="wide"><h2 class="big">Have an interesting idea? Let's connect.</h2>
<p>{a(EMAIL, "mailto:"+EMAIL, "btn solid")}{a("GitHub",GITHUB,"btn")}{a("Instagram",INSTAGRAM,"btn")}</p></section>
<footer>Designed and built by {NAME}. {date.today().year}</footer>''')
