export interface CadeiraResumo {
    id: string;
    nome: string;
}

export interface Cadeira extends CadeiraResumo {
    ano: number;
    semestre: number;
    ects: number;
    apresentacao: string;
    objetivos: string;
}