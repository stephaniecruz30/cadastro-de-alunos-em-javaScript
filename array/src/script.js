// Atividade criando array com objeto


const alunos = [
  {
    nome: "Jonas",
    idade: 19,
    curso: "Matemática",
    nota: 6.0
  },
   
{
    nome: "Mariana",
    idade: 20,
    curso: "Medicina Veterinária",
    nota: 8.5
},
{
    nome: "Helena",
    idade: 22,
    curso: "Nutrição",
    nota: 7.0
}
];

console.log(alunos);


alunos.forEach(aluno => {
    if (aluno.nota >= 7) {
        console.log(` ${aluno.nome} aprovado com nota ${aluno.nota}`);
    } else {
        console.log(`${aluno.nome} reprovado com nota ${aluno.nota}`);
    }
});









