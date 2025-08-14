import express from 'express'
import db, { conectaNaDatabase } from './config/dbConnect.js'
import AutoresSchema from './models/Autores.js'
import EditorasSchema from './models/Editoras.js'
import LivrosSchema from './models/Livros.js'
import router from './routers/EditorasRouter.js'

const conexao = await conectaNaDatabase()


const app = express() // Iniciando o servidor
app.use(express.json()) // Usado para interceptar as requisições -- Obter json do body

const livros = [
    {
        id: 1,
        titulo: 'O Senhor dos Aneis'
    },
    {
        id: 2,
        titulo: 'O Hobbit'
    },
]

function buscaLivro(id){
    return livros.findIndex(livro => livro.id === Number(id))
}

app.get('/',(req,res) => {
    res.status(200).send('Curso de Node.js')
})


// app.get('/livros',(req,res)=>{
//     res.status(200).json(livros)
// })

// app.post('/livros',(req,res) => {
//     const livro = req.body
//     res.status(201).send('Livro cadastrado com sucesso!')
// })

// app.get('/livros/:id',(req,res) => {
//     const index = buscaLivro(req.params.id)
//     res.status(200).json(livros[index])
// })

// app.put('/livros/:id',(req,res) => {
//     const index = buscaLivro(req.params.id)
//     livros[index].titulo = req.body.titulo
//     res.status(200).json(livros[index])
// })


// app.delete('/livros/:id',(req,res) => {
//     const index = buscaLivro(req.params.id)
//     livros.splice(index,1)
//     return res.status(204).json('Livro removido com sucesso!')
// })

app.get('/autores', async (req,res) => {
    const autores = await AutoresSchema.findAll();
    res.status(200).json(autores)
})

app.post('/autores',async (req,res) => {
    const autor = req.body
    const autorCriado = await AutoresSchema.create(autor)
    res.status(201).json(autorCriado)
})

app.put('/autores/:id',async (req,res) => {
    const autor = await AutoresSchema.findByPk(req.params.id)
    autor.update(req.body)
    res.status(200).json(autor)
})

app.delete('/autores/:id',async (req,res) => {
    const autor = await AutoresSchema.findByPk(req.params.id)
    if(!autor)
        return res.status(404).json({'message':'Usuário não encontrado.'})
    await autor.destroy()
    
    return res.status(204).send('Usuário deletado.')
})


app.post('/livros',async (req,res) => {
    const {titulo,preco,paginas} = req.body
    const autor = await AutoresSchema.findByPk(req.body.codautor)
    const editora = await EditorasSchema.findByPk(req.body.codeditora)
    const livro = {
        titulo,
        preco,
        paginas,
        codautor: autor.codautor,
        codeditora: editora.codeditora
    }
    
    console.log(livro)

    const livroCriado = await LivrosSchema.create(livro)
    return res.status(201).json(livroCriado)


})

app.use('/editoras',router)

app.get('/livros',async (req,res) => {
    const livros = await LivrosSchema.findAll()
    return res.status(200).json(livros)
})
export default app