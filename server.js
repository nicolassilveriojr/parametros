const express = require ("express");
const app = express();

app.use(express.json());
let alunos = [
    {id:1,nome:"ana"},

    {id:2,nome:"Carlos"},

    {id:3,nome:"Maria"}

];
//Get / Alunos
// Lista todos os alunos
app.get("/alunos",(req, res)=>{
    res.json(alunos)
});

//get /alunos/:id
//buscar aluno por ID
// localhost:3000/alunos/1
app.get("/alunos/:id",(req, res)=>{

    const id = parseInt(req.params.id)
    const aluno = alunos.find(a => a.id === id)

    if(!aluno){
        return res.status(404).json({erro:"Aluno não encontrado"})
    }
    res.json(aluno);

});

// /aluno
//cadastrar aluno

app.post("/alunos",(req,res)=>{
    const {nome} = req.body;
    if(!nome) {
        return res.status(400).json({erro:"Nome é obrigatorio"});
    }
    const novoAluno = {
        id: alunos.length + 1,
        nome: nome
    };
    alunos.push(novoAluno);
    res.status(201).json(novoAluno)

})
app.listen(3003, ()=>{console.log("Servidor Ligado!")});
