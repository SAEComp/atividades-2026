// vamos definir como os objetos devem ser, mas nao estamos verficando nada com isso
// a verificação de tipos de dados se dá pelo schemas usando o zod

export interface dados{
    id: number;
    titulo: string;
    concluido: boolean;
}
