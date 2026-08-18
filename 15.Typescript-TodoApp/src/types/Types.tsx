export interface TodoİnitialState {//interface normal fonk gibi eşittir ifadesine gerek yok ama
    todos: TodoTypes[]
}

export interface TodoTypes {
    id: number,
    content: string
}