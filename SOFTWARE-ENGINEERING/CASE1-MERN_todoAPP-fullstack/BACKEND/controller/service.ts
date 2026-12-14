import {Todo} from '../db/model/schema';

export async function createTodo(data: any){
    try{
        const newTodo = await Todo.create(data);
        console.log('Todo created successfully:', newTodo);
        return {
            status: "success",
            message: "Todo created successfully",
            data: newTodo
        }
    }catch(error){
        console.error('Error creating todo:', error);
        
        return {
            status: "failed",
            message: error
        };
    }
}

export async function getAllTodos(){
    try{
        const todos = await Todo.find();
        return {
            status: "success",
            message: "Todos retrieved successfully",
            data: todos
        }
    }catch(error){
        console.error('Error retrieving todos:', error);
        return {
            status: "failed",
            message: error
        };
    }
}

export async function getTodoById(id: string){
    try{
        const item = await Todo.findById(id);
        if(!item){
            return {
                status: "failed",
                message: "todo with the given id not found"
            }
        }
        return {
            status: "success",
            message: "todo retrieved successfully",
            data: item
        }
    }catch(error){
        console.error('Error retrieving todo:', error);
        return {
            status: "failed",
            message: error
        };
    }
}

export async function updateTodo(id: string, data: any){
    try{
        const item = await Todo.findByIdAndUpdate({"_id": id}, data, {new: true});
        if(!item){
            return {
                status: "failed",
                message: "todo with the given id not found"
            }
        }
        return {
            status: "success",
            message: "todo updated successfully",
            data: item
        }
    }catch(error){
        console.error('Error updating todo:', error);
        return {
            status: "failed",
            message: error
        };  
    }
}

export async function deleteTodo(id: string){
    try{
        const item = await Todo.findByIdAndDelete(id);
        if(!item){
            return {
                status: "failed",
                message: "todo with the given id not found"
            }
        }
        return {
            status: "success",
            message: "todo deleted successfully",
            data: item
        }
    }catch(error){
        console.error('Error deleting todo:', error);
        return {
            status: "failed",
            message: error
        };  
    }
}