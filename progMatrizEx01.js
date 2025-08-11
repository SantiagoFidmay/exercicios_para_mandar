let mat = []

for(let i = 0; i < 5 ; i++){
    mat[i] = []
    for(let j = 0; j < 5; j++){
       if( i % 2 === j){
        mat[i][j] = 5
       }else{
        mat[i][j] = 3
       }
    }
}
console.table(mat)
console.log('----------------------------')

function somaMatriz(){
    let soma = 0

    for(let i = 0; i < 5;i++){
    for(let j = 0; j < 5; j++){
        
        soma += mat[i][j]
    }
    console.table(mat)
   console.log('------------------')
   console.log(soma)
   console.log('------------------')

}
}
somaMatriz()



