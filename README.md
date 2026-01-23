# Nidan vitals Application - FHIR R4 Patient Vitals System
# Overview
This application serves as a clinical control center that enables healthcare professionals to:

- Record patient vitals (height, weight, blood pressure)
- Calculate BMI in real-time
- Automatically categorize patients based on health metrics
- Receive visual alerts for critical conditions (obesity, hypertension)
- Search and filter patient records efficiently

# Installation 
Clone the repository

- bash  git clone https://github.com/Kristinashahi/nidan-vital.git
   cd nidan-vitals

- Install Backend Dependencies

    bash cd backend
    npm install

- Install Frontend Dependencies

    bash   cd ../frontend
    npm install

Running the Application
- Start Backend Server
    cd backend
    npm run dev

You should see:
    Seeding initial data...
    Seeded 5 patient records
    Server is running on http://localhost:8080
    Health check: http://localhost:8080/api/health
    API Docs: http://localhost:8080/api/fhir/observation

- Start Frontend Application
    Open a new terminal window and run:
    cd frontend
    npm run dev

You should see:
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/

Access the Application
Open your browser and navigate to: http://localhost:5173/


## Tech Stack
- Backend: Node.js + Express.js + FHIR library
- Frontend: React + Vite
- Database: in-memory data store
- LOINC Codes:
    85353-1 (Vital signs panel)
    8302-2 (Body height)
    29463-7 (Body weight)
    39156-5 (BMI)
    8480-6 (Systolic BP)
    8462-4 (Diastolic BP)

visual demo link - https://drive.google.com/file/d/1tP1RCY2OUynI99Pj-0XHBljTAKAoq7oO/view?usp=sharing

