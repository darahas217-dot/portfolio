# Sai Darahas: portfolio
Single-page Streamlit site: hero, about, education, skills, two project case studies, exploring, contact. Built with Python, Streamlit, HTML, CSS and canvas JavaScript.

## Structure
- `main.py`: entrypoint
- `components/sections.py`: page markup
- `components/effects.js`: 3D linkage, gradient descent, equations, gears, velocity vector, neural network
- `components/styles.py`: all CSS
- `data/portfolio_content.py`: text, skills, projects, links
- `.streamlit/config.toml`: theme

## Run locally (Python 3.10+)
    cd my_portfolio
    pip install -r requirements.txt
    streamlit run main.py

## Update
Edit `data/portfolio_content.py`. Personal details are at the top; add projects to `PROJECTS`. The education text, hero copy and score bars are in `components/sections.py`.

## Deploy
1. Create a GitHub repository and push the contents of `my_portfolio` to it.
2. Open share.streamlit.io and connect GitHub.
3. Create an app: pick the repository and branch, entrypoint `main.py`.
4. Deploy, then check every link on the live site.
