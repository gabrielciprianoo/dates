const Patient = ({ patient, setPatient }) => {

    const { pet, owner, email, symptoms } = patient

    return (
        <div className="bg-white shadow-md rounded-md px-5 py-10 m-5">
            <p className="font-bold mb-3 uppercase">Nombre: {''}
                <span className="font-normal normal-case">{pet}</span>
            </p>
            <p className="font-bold mb-3 uppercase">Propietario: {''}
                <span className="font-normal normal-case">{owner}</span>
            </p>
            <p className="font-bold mb-3 uppercase">Email: {''}
                <span className="font-normal normal-case">{email}</span>
            </p>
            <p className="font-bold mb-3 uppercase">Sintomas: {''}
                <span className="font-normal normal-case">
                    {symptoms}
                </span>
            </p>

            <div className="flex gap-8 items-center mt-5">
                <button
                    className="bg-indigo-700 hover:bg-indigo-800
                     text-white uppercase font-bold py-2 px-4 rounded-lg transition-all"
                    onClick={()=> {setPatient(patient)}}
                >
                    Editar
                </button>
                <button
                    className="bg-red-700 hover:bg-red-800
                     text-white uppercase font-bold py-2 px-5 rounded-lg transition-all">
                    Eliminar
                </button>
               
            </div>
        </div>
    )
}

export default Patient