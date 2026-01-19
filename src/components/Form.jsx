import { useState, useEffect } from "react";
import Error from "./Error";

const Form = ({ patients, setPatients, patient }) => {
    const [pet, setPet] = useState('')
    const [owner, setOwner] = useState('')
    const [email, setEmail] = useState('')
    const [date, setDate] = useState('')
    const [symptoms, setSymptoms] = useState('')
    const [error, setError] = useState(false)

    useEffect(() => {
        if(Object.keys(patient).length > 0){
            const {owner, pet, email,date, symptoms} = patient
            setOwner(owner)
            setPet(pet)
            setEmail(email)
            setDate(date)
            setSymptoms(symptoms)
        }
    },[patient])

    const generateId = ()=>{
        const random = Math.random().toString(36).substr(2)
        const date = Date.now().toString(36)

        return random + date
    }

    const handleSubmmit = (e) => {
        e.preventDefault();
        if ([pet, owner, email, date, symptoms].includes('')) {
            setError(true)
            return
        }

        setError(false)

        const patient = {
            pet,
            owner,
            email,
            date,
            symptoms,
            id: generateId()
        }

        setPatients([...patients, patient])
        setPet('')
        setOwner('')
        setEmail('')
        setDate('')
        setSymptoms('')
    }

    const inputClasses = "w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
    const labelClasses = "block text-sm font-semibold text-slate-700 mb-2"

    return (
        <div className="md:w-1/2 lg:w-2/5 px-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-800">Agregar Paciente</h2>
                    <p className="text-slate-500 mt-1">Completa el formulario para registrar una nueva cita</p>
                </div>

                <form onSubmit={handleSubmmit}>
                    {error && <Error>Todos los campos son obligatorios</Error>}

                    <div className="space-y-5">
                        <div>
                            <label htmlFor="pet" className={labelClasses}>
                                Nombre de la Mascota
                            </label>
                            <input
                                type="text"
                                name="pet"
                                id="pet"
                                placeholder="Ej: Max, Luna, Rocky..."
                                className={inputClasses}
                                value={pet}
                                onChange={(e) => { setPet(e.target.value) }}
                            />
                        </div>

                        <div>
                            <label htmlFor="name" className={labelClasses}>
                                Nombre del Propietario
                            </label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                placeholder="Nombre completo del dueño"
                                className={inputClasses}
                                value={owner}
                                onChange={(e) => { setOwner(e.target.value) }}
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className={labelClasses}>
                                Email de Contacto
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                placeholder="correo@ejemplo.com"
                                className={inputClasses}
                                value={email}
                                onChange={(e) => { setEmail(e.target.value) }}
                            />
                        </div>

                        <div>
                            <label htmlFor="date" className={labelClasses}>
                                Fecha de Alta
                            </label>
                            <input
                                type="date"
                                name="date"
                                id="date"
                                className={inputClasses}
                                value={date}
                                onChange={(e) => { setDate(e.target.value) }}
                            />
                        </div>

                        <div>
                            <label htmlFor="symptoms" className={labelClasses}>
                                Sintomas
                            </label>
                            <textarea
                                name="symptoms"
                                id="symptoms"
                                placeholder="Describe los sintomas observados..."
                                className={`${inputClasses} resize-none`}
                                rows="4"
                                value={symptoms}
                                onChange={(e) => { setSymptoms(e.target.value) }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-8 bg-teal-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors"
                    >
                        Agregar Paciente
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Form;
