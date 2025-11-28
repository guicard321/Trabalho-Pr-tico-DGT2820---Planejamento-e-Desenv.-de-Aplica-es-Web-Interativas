// Função swap: troca os valores de duas posições de um vetor
const swap = (vetor, pos1, pos2) => {
    [vetor[pos1], vetor[pos2]] = [vetor[pos2], vetor[pos1]];
};

// Função shuffle: embaralha os elementos de um vetor
const shuffle = (vetor, trocas) => {
    for (let i = 0; i < trocas; i++) {
        const pos1 = Math.floor(Math.random() * vetor.length);
        const pos2 = Math.floor(Math.random() * vetor.length);
        swap(vetor, pos1, pos2);
    }
};

// Função bubble_sort: ordena vetor com Bubble Sort
const bubble_sort = (vetor) => {
    const len = vetor.length;
    for (let i = 0; i < len; i++) {
        for (let j = 0; j < len - 1 - i; j++) {
            if (vetor[j] > vetor[j + 1]) {
                swap(vetor, j, j + 1);
            }
        }
    }
};

// Função selection_sort: ordena vetor com Selection Sort
const selection_sort = (vetor) => {
    const len = vetor.length;
    for (let i = 0; i < len; i++) {
        let min = i;
        for (let j = i + 1; j < len; j++) {
            if (vetor[j] < vetor[min]) {
                min = j;
            }
        }
        if (min !== i) {
            swap(vetor, i, min);
        }
    }
};

// Função quick_sort: ordena vetor com Quick Sort (recursivo)
const quick_sort = (vetor, inicio, fim) => {
    if (inicio < fim) {
        // O enunciado pede para passar o valor do pivot para o particionamento.
        // Assumiremos aqui que o pivot inicial é o último elemento.
        const pivotValue = vetor[fim];
        const pIndex = particionamento(vetor, inicio, fim, pivotValue);
        
        quick_sort(vetor, inicio, pIndex - 1);
        quick_sort(vetor, pIndex + 1, fim);
    }
};

// Função particionamento: apoio ao quick_sort
const particionamento = (vetor, inicio, fim, pivot) => {
    let i = inicio - 1;
    for (let j = inicio; j < fim; j++) {
        if (vetor[j] <= pivot) {
            i++;
            swap(vetor, i, j);
        }
    }
    swap(vetor, i + 1, fim);
    return i + 1;
};