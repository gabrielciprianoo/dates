import Patient from "./Patient";        
const PatientList = ({ patients, setPatient }) => {
   
    return (
        <div className="md:w-1/2 lg:w-3/5 md:overflow-y-scroll h-screen">
            <h2 className="font-black text-3xl text-center">Listado de Pacientes</h2>
            <p className="text-lg mt-5 text-center mb-10">
                Administra tus {' '}
                <span className="text-indigo-600 font-bold">Pacientes y Citas</span>
            </p>

            {
                patients.length > 0 ? (
                    patients.map((patient) => (
                        <Patient key={patient.id} patient={patient} setPatient={setPatient}/>
                    ))
                ) : (

                    <h2 className="text-gray-700 text-3xl text-center">No hay pacientes</h2>

                )
            }
        </div>
    );
};

export default PatientList;
