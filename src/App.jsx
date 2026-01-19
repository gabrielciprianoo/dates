import { useState } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import PatientList from "./components/PatientList";

function App() {
  const [patients, setPatients] = useState([])
  const [patient, setPatient] = useState({})

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto py-12 px-4">
        <Header />

        <div className="mt-10 md:flex md:gap-8">
          <Form
            patients={patients}
            setPatients={setPatients}
            patient={patient}
          />
          <PatientList
            patients={patients}
            setPatient={setPatient}
          />
        </div>
      </div>
    </div>
  )
}

export default App
