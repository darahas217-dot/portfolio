from pathlib import Path
import streamlit as st
from components import sections as s
from components.styles import CSS

st.set_page_config(page_title="Sai Darahas | Portfolio", page_icon="⚙️", layout="wide")
st.html(CSS + '<div class="pf">' + s.top() + s.about_education_skills() + s.projects() + s.closing() + "</div>")
js = (Path(__file__).parent / "components" / "effects.js").read_text(encoding="utf-8")
st.html(f"<script>{js}</script>", unsafe_allow_javascript=True)
