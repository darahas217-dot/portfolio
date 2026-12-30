"""Edit text, skills, projects and links here."""
NAME = "Sai Darahas"
EMAIL = "darahas217@gmail.com"
GITHUB = "https://github.com/darahas217-dot"
INSTAGRAM = "https://www.instagram.com/darahas_sempai?lqvp=MTV3ZGFlZTIwZTAycQ=="
ABOUT = ["I study Mechanical Engineering at IIT Guwahati. Outside the syllabus, programming and AI caught my interest, and I kept going.",
         "I learn best by building: pick a problem, try something, find where it breaks, then understand why."]
SKILLS = {"Worked with": {"Programming": "Python", "Data": "NumPy, Pandas, Matplotlib, Data visualization, EDA",
    "Machine learning": "Scikit-learn, Regression, Classification, Feature engineering, Model evaluation, Ensemble learning",
    "Web": "HTML, CSS, Streamlit", "Tools": "Git, GitHub, Jupyter Notebook"},
  "Learning and exploring": {"Deep learning": "PyTorch, Neural networks, CNN fundamentals, Optimization concepts", "Web": "JavaScript"}}
PROJECTS = [
 {"title": "Mental Wellbeing Prediction", "kind": "scores",
  "what": "Estimates a student's mental health score from social media use, sleep, study, activity and stress. Educational project, not a medical or diagnostic tool.",
  "facts": {"Question": "How do daily habits relate to a mental health score?",
            "Approach": "EDA on 5,000 rows, encoding and log transform in a scikit-learn pipeline, then linear regression against random forest.",
            "Takeaway": "Random forest scored 0.98 on training data but 0.88 on test, a sign of overfitting. The tuned version scored 0.84 on test."},
  "tags": "Python, Pandas, NumPy, Scikit-learn, FastAPI, HTML",
  "links": {"View on GitHub": GITHUB + "/students-mental-health-ml-project"}},
 {"title": "Heart Disease ML Demo", "kind": "inputs",
  "what": "A form that takes clinical-style inputs and returns a model's predicted class. Educational demo only; it cannot diagnose heart disease.",
  "facts": {"Question": "Can a nearest-neighbours classifier be served as a usable web app?",
            "Approach": "One-hot encoded categories, five scaled numeric columns and a KNN model behind a Streamlit form.",
            "Takeaway": "The app checks that column count and order match the saved model before predicting."},
  "tags": "Python, Pandas, Scikit-learn, Streamlit",
  "links": {"View Live Project": "https://heart-prediction-ml-model-b8sbt3urdrvu5udhjvv2x8.streamlit.app/", "View source": GITHUB + "/heart-prediction-ml-model"}}]
EXPLORING = {"Deep learning": "How layered models learn representations.", "PyTorch": "Writing training loops.",
 "Neural networks": "The mechanics under the libraries.", "AI engineering": "Turning a model into something dependable.",
 "Agentic AI": "Models that plan and use tools.", "Retrieval-augmented generation": "Grounding answers in documents.",
 "AI-powered applications": "Putting the pieces in front of users."}
