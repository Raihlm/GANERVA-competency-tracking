import { createTodo, deleteTodo, getAllTodos, getTodoById, updateTodo } from "./service";
import { Request, Response } from 'express';
import { TodoSchemaValidate } from "../db/model/schema";

export async function createTodoHandler(req: Request, res: Response) {
    const data = {
        title: req.body.title,
        description: req.body.description,
        urgency: req.body.urgency,
        expectedStartDate: req.body.expectedStartDate,
        expectedEndDate: req.body.expectedEndDate,
        actualStartDate: req.body.actualStartDate,
        actualEndDate: req.body.actualEndDate,
        complainment: req.body.complainment,
        aiEvaluation: req.body.aiEvaluation
    };

    const {error, value } = TodoSchemaValidate.validate(data);

    if(error){
        res.send(error.message);
    }else{
        const service = await createTodo(data);
        res.status(201).send(service);
    }

}

export async function getAllTodo(req: Request, res: Response){
    const data = await getAllTodos();
    res.status(201).send(data);
}


export async function getTodoById(req: Request, res: Response){
    const data = await getTodoById(req.body.id);

    

}