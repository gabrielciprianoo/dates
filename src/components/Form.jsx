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
    return (
        <div className="md:w-1/2 lg:w-2/5">
            <h1 className="font-black  text-3xl text-center">Seguimiento Pacientes</h1>
            <p className="text-lg mt-5 text-center mb-10">
                Agrega Pacientes y {''}
                <span className="text-indigo-600 font-bold">Administralos</span>
            </p>

            <form action="" className="bg-white shadow-md rounded-lg py-10 px-5 mb-10 mx-5">
                {
                    error && <Error>Todos los campos son obligatorios</Error>

                }
                <div className="mb-5">
                    <label
                        htmlFor="pet"
                        className="block text-gray-700 uppercase font-bold "
                    >
                        Nombre Mascota
                    </label>
                    <input
                        type="text"
                        name="pet"
                        id="pet"
                        placeholder="Ingresa el nombre de la mascota"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={pet}
                        onChange={(e) => { setPet(e.target.value) }}
                    />
                </div>

                <div className="mb-5">
                    <label
                        htmlFor="name"
                        className="block text-gray-700 uppercase font-bold "
                    >
                        Nombre Propietario
                    </label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Ingresa el nombre del propietario"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={owner}
                        onChange={(e) => { setOwner(e.target.value) }}
                    />
                </div>

                <div className="mb-5">
                    <label
                        htmlFor="email"
                        className="block text-gray-700 uppercase font-bold "
                    >
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Ingresa el email del propietario"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value) }}
                    />
                </div>

                <div className="mb-5">
                    <label
                        htmlFor="date"
                        className="block text-gray-700 uppercase font-bold "
                    >
                        Alta
                    </label>
                    <input
                        type="date"
                        name="date"
                        id="date"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={date}
                        onChange={(e) => { setDate(e.target.value) }}
                    />
                </div>
                <div className="mb-5">
                    <label
                        htmlFor="symptoms"
                        className="block text-gray-700 uppercase font-bold "
                    >
                        Sintomas
                    </label>
                    <textarea
                        name="symptoms"
                        id="symptoms"
                        placeholder="Describe los sintomas de la mascota"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
                        value={symptoms}
                        onChange={(e) => { setSymptoms(e.target.value) }}
                    />
                </div>

                <input
                    type="submit"
                    className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
                    value="Agregar Paciente"
                    onClick={(e) => { handleSubmmit(e) }}
                />

            </form>
        </div>
    )
}

export default Form;
