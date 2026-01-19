import Patient from "./Patient";        

const PatientList = ({ patients, setPatient }) => {
    return (
        <div className="md:w-1/2 lg:w-3/5 px-4">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Listado de Pacientes</h2>
                    <p className="text-slate-500 mt-1">
                        {patients.length > 0 
                            ? `${patients.length} paciente${patients.length !== 1 ? 's' : ''} registrado${patients.length !== 1 ? 's' : ''}`
                            : 'Sin pacientes registrados'
                        }
                    </p>
                </div>
                {patients.length > 0 && (
                    <span className="bg-teal-100 text-teal-700 text-sm font-semibold px-3 py-1 rounded-full">
                        {patients.length}
                    </span>
                )}
            </div>

            <div className="md:h-[calc(100vh-280px)] md:overflow-y-auto md:pr-2 space-y-4">
                {patients.length > 0 ? (
                    patients.map((patient) => (
                        <Patient key={patient.id} patient={patient} setPatient={setPatient}/>
                    ))
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
                        <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-2">No hay pacientes</h3>
                        <p className="text-slate-500 max-w-xs mx-auto">
                            Comienza agregando tu primer paciente usando el formulario
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientList;
