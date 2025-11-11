import './style.css'
import Trash from '../../assets/trash.svg'

function Home() {

  const users = [
    {
      id: 'asdsad-123123',
      name: 'João Silva',
      age: 30,
      email: 'joao@email.com',
    },
    {
      id: 'asdsad-456456',
      name: 'Maria Souza',
      age: 25,
      email: 'maria@email.com',
    },
    {
      id: 'asdsad-789789',
      name: 'Pedro Oliveira',
      age: 28,
      email: 'pedro@email.com',
    },
  ]

  return (

    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input name="name" type="text" placeholder="Nome" />
        <input name="age" type="number" placeholder="Idade" />
        <input name="email" type="email" placeholder="Email" />
        <button type="button">Cadastrar</button>
      </form>

      {users.map(user => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button>
            <img src={Trash} />
          </button>
        </div>
      ))}


    </div>
  )
}

export default Home
