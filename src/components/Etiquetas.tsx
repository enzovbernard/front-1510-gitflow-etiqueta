import { useState } from "react"

type Cliente = {nome:string, email:string, cpf:string}

export default function Etiquetas(){

    const [cliente, setCliente] = useState<Cliente>({nome:"", email:"", cpf:""})

    const [listaClientes, setListaClientes] = useState<Cliente[]>([])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target
        setCliente({...cliente, [name]:value})
    }

    const handleSubmit = (e:React.FormEvent)=>{
        e.preventDefault()
        setListaClientes([...listaClientes, cliente])
        setCliente({nome:"", email:"", cpf:""})
    }

    return(
        <div className="font-sans bg-slate-800 min-h-screen p-5 flex flex-col gap-5">
            <form onSubmit={handleSubmit} className="w-96 m-auto bg-slate-200 border-4 border-slate-400 rounded-md p-1 flex flex-col gap-5">
                <fieldset className="p-5 mb-5">
                    <legend className="text-2xl font-bold text-center p-2.5">Dados Pessoais</legend>
                    <input className="mb-1 p-1.5 rounded-md outline-gray-600 w-full" type="text" name="nome" placeholder="Nome"
                            value={cliente.nome} onChange={handleChange}/>
                    <input className="mb-1 p-1.5 rounded-md outline-gray-600 w-full" type="text" name="email" placeholder="Email"
                            value={cliente.email} onChange={handleChange}/>
                    <input className="mb-1 p-1.5 rounded-md outline-gray-600 w-full" type="text" name="cpf" placeholder="CPF"
                            value={cliente.cpf} onChange={handleChange}/>
                    <button className="py-1.5 px-4 text-white rounded-md bg-green-700 hover:bg-green-800" type="submit">Criar</button>
                </fieldset>
            </form>
            <div className="mt-4 w-full bg-slate-500 flex flex-wrap justify-evenly grow">

                {
                    listaClientes.map((cli, index)=>(

                    <div key={index} className="h-28 p-2.5 border-4 border-slate-800 w-96 m-2.5 bg-slate-700 rounded-md">
                        <p className="mb-1 font-bold text-white">Nome: {cli.nome}</p>
                        <p className="mb-1 font-bold text-white">E-mail: {cli.email}</p>
                        <p className="mb-1 font-bold text-white">CPF: {cli.cpf}</p>
                    </div>
                    ))
                }

            </div>
        </div>
    )
}