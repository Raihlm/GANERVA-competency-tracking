import {Schema, model} from 'mongoose';
import Joi from 'joi';;

export const TodoSchemaValidate = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    urgency: Joi.string().valid('low', 'medium', 'high').required(),
    expectedStartDate: Joi.date().required(),
    expectedEndDate: Joi.date().required(),
    actualStartDate: Joi.date().required(),
    actualEndDate: Joi.date().required(),
    complainment: Joi.string().required(),
    aiEvaluation: Joi.string().required()
});

interface ITodo {
    title: string;
    description: string;
    urgency: 'low' | 'medium' | 'high';
    expectedStartDate: Date;
    expectedEndDate: Date;
    actualStartDate: Date;
    actualEndDate: Date;
    complainment: string;
    aiEvaluation: string;
}

const todoSchema = new Schema<ITodo>({
    title: { type: String, required: true },
    description: { type: String, required: true },
    urgency: { type: String, enum: ['low', 'medium', 'high'], required: true },
    expectedStartDate: { type: Date, required: true },
    expectedEndDate: { type: Date, required: true },
    actualStartDate: { type: Date, required: true },
    actualEndDate: { type: Date, required: true },
    complainment: { type: String, required: true },
    aiEvaluation: { type: String, required: true }
});

export const Todo = model<ITodo>('Todo', todoSchema);


