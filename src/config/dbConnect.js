import { Sequelize } from "sequelize";

const db = new Sequelize('expressdb','root','root',{
    host:'localhost',
    dialect: 'mysql'
})

export async function conectaNaDatabase(){
    try{
        await db.authenticate();
        console.log('Conectado com o banco')
    }catch(err){
        console.error("Erro ao conectar com a base: " + err.message)
    }

}

export default db